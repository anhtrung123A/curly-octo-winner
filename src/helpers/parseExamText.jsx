// helpers/parseExamText.js
export const parseExamText = (lines) => {
  const questions = [];
  let currentQuestion = null;

  lines.forEach((rawLine) => {
    const line = rawLine.trim();

    // Skip irrelevant lines (e.g. "Mã đề 401", "Page 1/5", etc.)
    if (!line || /^(Mã|Page|Trang|Đề|Test)/i.test(line)) return;

    // Match "Question 4:" OR "Question 4." (optionally with inline A.)
    const questionWithAnswerMatch = line.match(/^Question\s+(\d+)[.:]\s*(A\.\s*.+)?/i);
    const questionMatch = line.match(/^Question\s+(\d+)[.:]?/i);
    const answerMatch = line.match(/^([A-Da-d])\.\s*(.*)/);

    // Case 1: "Question 4: A. in contrast"
    if (questionWithAnswerMatch && questionWithAnswerMatch[2]) {
      if (currentQuestion) questions.push(currentQuestion);

      currentQuestion = {
        id: parseInt(questionWithAnswerMatch[1]),
        content: "Default question content",
        answers: [
          { key: "a", content: "", isCorrect: false },
          { key: "b", content: "", isCorrect: false },
          { key: "c", content: "", isCorrect: false },
          { key: "d", content: "", isCorrect: false },
        ],
      };

      // Extract first answer from same line
      const firstAnswerMatch = questionWithAnswerMatch[2].match(/^A\.\s*(.*)/i);
      if (firstAnswerMatch) {
        currentQuestion.answers[0].content = firstAnswerMatch[1].trim();
      }
    }

    // Case 2: "Question 5:" or "Question 5."
    else if (questionMatch) {
      if (currentQuestion) questions.push(currentQuestion);

      currentQuestion = {
        id: parseInt(questionMatch[1]),
        content: "Default question content",
        answers: [
          { key: "a", content: "", isCorrect: false },
          { key: "b", content: "", isCorrect: false },
          { key: "c", content: "", isCorrect: false },
          { key: "d", content: "", isCorrect: false },
        ],
      };
    }

    // Case 3: Normal "A. ..." line
    else if (answerMatch && currentQuestion) {
      const key = answerMatch[1].toLowerCase();
      const content = answerMatch[2].trim();
      const idx = currentQuestion.answers.findIndex((a) => a.key === key);
      if (idx >= 0) {
        currentQuestion.answers[idx].content = content;
      }
    }
  });

  if (currentQuestion) questions.push(currentQuestion);

  return questions;
};
