import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import styled from "styled-components";
import { roundUpToMultipleOfFour } from "../../../helpers/functions";
import {
  errorToastify,
  warnToastify,
  successToastify,
} from "../../../helpers/Toastify";
import icons from "../../../utils/icons";
import { ViewQuestion } from "../../components";
import { useNavigate, useNavigation, useParams } from "react-router-dom";
import { createquestion } from "../../../api/teacher/class";
import { useMutation } from "@tanstack/react-query";
import { parseExamText } from "../../../helpers/parseExamText";
const CreateExam = () => {
  const jsonData = {
    text_lines: [
      "BÔ GIÁO DUC VÀ ĐÀO TAO",
      "KY THI TÓT NGHIEP TRUNG HQC PHO THONG NÃM 2023",
      "DÈ THI CHÍNH THÚC",
      "Bài thi: NGOAI NGŪ; Môn thi: TIÉNG ANH",
      "(Dê thi có 04 trang)",
      "Thòi gian làm bài: 60 phút, không kê thòi gian phát dê",
      "Ho, tên thí sinh:",
      "Mã dê thi 403",
      "Só báo danh:",
      "Mark the letter A, B, C, or D on your answer sheet to indicate the word whose underlined part differs",
      "from the other three in pronunciation in each of the following questions.",
      "Question 1:",
      "A.",
      "chicken",
      "B. children",
      "C. chemist",
      "D. chairman",
      "Question 2:",
      "A. south",
      "B. count",
      "C. group",
      "D. ground",
      "Mark the letter A, B, C, or D on your answer sheet to indicate the word that differs from the other three",
      "in the position of stress in each of the following questions.",
      "Question 3:",
      "A. manager",
      "B. direction",
      "C. company",
      "D. charity",
      "Question 4: A. avoid",
      "B. hurry",
      "C. remain",
      "D. agree",
      "Mark the letter A, B, C, or D on your answer sheet to indicate the sentence that best completes each of the",
      "following exchanges.",
      "Question 5: David is in a restaurant.",
      '- David: "',
      '?"',
      '- The waitress: "Here you are."',
      "A. Can I have the menu, please",
      "B. Can I speak Korean here",
      "C. Can I pay in cash here",
      "D. Can I wait for my friend here",
      "Question 6: Lan and Giang are discussing lifelong learning.",
      '- Lan: "I think students should develop lifelong learning."',
      '- Giang: "',
      '. It helps them update their knowledge and skills by themselves."',
      "A. That's not a good idea",
      "B. I don't think it's a good idea",
      "C. I quite disagree with you",
      "D. I quite agree with you",
      "Mark the letter A, B, C, or D on your answer sheet to indicate the word(s) OPPOSITE in meaning to the",
      "underlined word(s) in each of the following questions.",
      "Question 7: I think you owe Henry an apology. What you said to him yesterday was really below the belt.",
      "A. unfair and kind",
      "B. fair and kind",
      "C. fair and unkind",
      "D. fair and cruel",
      "Question 8: The singer was given a lot of flowers for her incredible performance.",
      "A. delightful",
      "B. wonderful",
      "C. horrible",
      "D. exciting",
      "Mark the letter A, B, C, or D on your answer sheet to indicate the word CLOSEST in meaning to the",
      "underlined word in each of the following questions.",
      "Question 9: Having worked on his short story for half a year, the writer was finally able to portray the full",
      "beauty of his homeland.",
      "A. collect",
      "B. enter",
      "C. gather",
      "D. describe",
      "Question 10: My younger sister dreams of studying overseas, so she intends to learn English intensively for",
      "a scholarship.",
      "A. plans",
      "B. moves",
      "C. leaves",
      "D. quits",
      "Mark the letter A, B, C, or D on your answer sheet to indicate the correct answer to each of the following",
      "questions.",
      "Question 11: Although the students in my class have been learning English for three months, they can",
      "confidently with foreigners.",
      "A. communicatively",
      "B. communication",
      "C. communicative",
      "D. communicate",
      "Question 12: Many people",
      "in the park when it started to rain.",
      "A. were walking",
      "B. have walked",
      "C. walk",
      "D. are walking",
      "Question 13: It is uncommon for the director to",
      "power to his finance manager to make financial",
      "decisions for the company.",
      "A. terminate",
      "B. authorise",
      "C. delegate",
      "D. navigate",
      "Question 14: Before you decide to purchase that car, it is crucial that you should look into it carefully. It's",
      "unwise to buy a pig",
      ".",
      "A. in a pack",
      "B. in a pole",
      "C. in a nudge",
      "D. in a wheel",
      "Question 15: The monitor of our class is talking about having a new",
      "published in the next issue of the",
      "school bulletin..",
      "A. movie",
      "B. podcast",
      "C. editor",
      "D. article",
      "Question 16: I",
      "to join the singing contest last month, but I was unable to.",
      "Trang 1/4 - Mã dè thi 403",
      "A. was encouraging",
      "B. encouraged",
      "C. encourages",
      "D. was encouraged",
      "Question 17: Giang is 1.51 meters tall, and Hien is 1.60 meters tall. Giang is",
      "Hien.",
      "A. taller than",
      "B. older than",
      "C. shorter than",
      "D. younger than",
      "Question 18: We will deliver the goods to our customers",
      ".",
      "A. as soon as we come back home",
      "B. as soon as we came back home",
      "C. as soon as we were coming back home",
      "D. as soon as we had come back home",
      "Question 19: My sister wants",
      "a second language while she is studying at school.",
      "A. to learning",
      "B. learn",
      "C. to learn",
      "D. learned",
      "Question 20: It's difficult",
      "us to go out because of the bad weather.",
      "A. for",
      "B. on",
      "C. towards",
      "D. to",
      "Question 21: She ran out of money. It would take her a long time to",
      "her financial difficulty.",
      "A. get up",
      "B. get over",
      "C. go off",
      "D. go out",
      "Question 22: They are raising funds for homeless children,",
      "?",
      "A. don't they",
      "B. aren't they",
      "C. are they",
      "D. do they",
      "Question 23: Vietnam has become an attractive tourist destination in",
      "Asia.",
      "A. Ø (no article)",
      "B. the",
      "C. a",
      "D. an",
      "Question 24: The Browns apologised to their neighbours for",
      "much noise at the party last night.",
      "A. mixing",
      "B. making",
      "C. taking",
      "D. doing",
      "Question 25:",
      "a big fine for speeding, the driver felt very sorry thinking if only he had followed the",
      "traffic rules.",
      "A. To give",
      "B. Giving",
      "C. Given",
      "D. Having given",
      "Read the following passage and mark the letter A, B, C, or D on your answer sheet to indicate the correct",
      "word or phrase that best fits each of the numbered blanks from 26 to 30.",
      "Getting work experience is a good way for young people who are still at school to see whether they",
      "would enjoy a particular career. Future employers like to know about their work experience (26)",
      "they think is important for them in the process of recruiting employees. And young people get the chance to",
      "consider (27)",
      "possibilities for a future career with working professionals. In addition. they will find",
      "these professionals' advice specially helpful thinking about the different choices they will have to (28)",
      ".",
      "Work experience often involves uncomfortable situations, (29)",
      "people who in such situations",
      "can learn how to behave appropriately in front of clients and how to respond to things in the workplace.",
      "Appearance is also important and they need to dress suitably whether they are going for a job as an engineer",
      "or an IT specialist, or a job which is perhaps less technical but equally (30)",
      ", such as a medical doctor",
      "or a teacher.",
      "(Adapted from Complete First for Schools)",
      "Question 26:",
      "A. where",
      "B. when",
      "C. who",
      "D. which",
      "Question 27:",
      "A. many",
      "B. one",
      "C. each",
      "D. none",
      "Question 28:",
      "A. fill",
      "B. do",
      "C. build",
      "D. make",
      "Question 29:",
      "A. but",
      "B. either",
      "C. nor",
      "D. for",
      "Question 30:",
      "A. commanding",
      "B. confusing",
      "C. understanding",
      "D. demanding",
      "Read the following passage and mark the letter A, B, C, or D on your answer sheet to indicate the correct",
      "answer to each of the questions from 31 to 35.",
      "Device-centred communication has become almost universal over the past twenty years. More than three",
      "quarters of people in the world now own a mobile device, and more than half communicate via social",
      "networking.",
      "It is now hard to imagine a world without mobile devices consisting of such things as mobile phones,",
      "laptops and tablets. They allow us to stay in touch with a large network of friends, no matter where they are.",
      "But many experts say that communicating with a device is nothing like talking with someone in person.",
      '"Body language, eye contact and tone of voice can tell us so much," psychologist Mary Peters says. "And',
      'none of those exist on a device. Even video chat removes many subtle clues."',
      "We don't know to what extent these technologies will permanently change the way people interact.",
      "People will always want to meet up with others in small and large groups. Indeed, it is fair to say that social",
      "media makes it easier than ever before for people to organise social events. However, there is still a danger",
      "that Device-centred communication may have a negative long-term impact on the way people interact with",
      "each other on a day-to-day basis.",
      "We must not, therefore, lose sight of the need to focus on the actual people around us, and remember",
      "that they deserve our real - not virtual - attention. The idea of a culture where people always have a screen",
      "Trang 2/4 - Mã dê thi 403",
      "between them sounds a bit funny, because deep understanding comes when we see the reactions on other",
      "people's faces.",
      "(Adapted from Solutions)",
      "Question 31: The passage is mainly about",
      ".",
      "A. the development of device-centred communication",
      "B. the definition of device-centred communication",
      "C. the misunderstanding of device-centred communication",
      "D. the impact of device-centred communication",
      "Question 32: The word They in paragraph 2 refers to",
      ".",
      "A. mobile phones",
      "B. mobile devices",
      "C. tablets",
      "D. laptops",
      "Question 33: In paragraph 2, in her statement about the advantages of communicating in person, Mary Peters",
      "mentioned all of the following EXCEPT",
      "A. body language",
      "B. tone of voice",
      "C. handshake",
      "D. eye contact",
      "Question 34: The word meet up in paragraph 3 is closest in meaning to",
      "A. get away",
      "B. come away",
      "C. come down",
      "D. get together",
      "Question 35: According to paragraph 4, deep understanding appears when",
      ".",
      "A. we communicate through social networking",
      "B. we see the reactions on the faces of other people",
      "C. we interact with modern technology",
      "D. we care about our virtual friends",
      "Read the following passage and mark the letter A, B, C, or D on your answer sheet to indicate the correct",
      "answer to each of the questions from 36 to 42.",
      "A recent survey into how teenagers in a Southeast Asian country spend their free time has come up with",
      "what some people regard as a surprising finding: many of those surveyed reported that they would rather",
      "stay at home and do things indoors than go out and experience real-life adventures. One in four teenagers",
      "surveyed believed that online experiences were as fulfilling as real life, and more than half were actually",
      "afraid of trying new experiences. When asked about their most memorable experience over the previous ten",
      "months, nearly 30% of boys said 'playing a new video game', while 10% of all teenagers said it was watching",
      "a new TV series. On asking for more detailed information, researchers found that 20% of boys and 22% of",
      "girls said they had never had real-life adventure.",
      "It would be easy to blame technological advances for these findings. After all, today's teenagers have",
      "many more indoor activities to choose from than did their parents. About half a century ago children were",
      "expected to spend more of their free time outside. But researchers do not put the blame wholly on technology.",
      "To members of older generations, these findings are worrying, because it means that young people",
      "increasingly rely on virtual reality and are consequently missing out on real outdoor activities such as",
      "mountain climbing, kayaking, etc., which have always been regarded as both enjoyable and character-",
      "building. They surveyed adults said they thought today's youth were more protected than they had been",
      "when they were growing up. Giving examples of this protection, more than half said they would not let their",
      "teenagers to get into a taxi on their own. It is not clear whether adults believe the world is more dangerous",
      "than it used to be or whether they do not trust today's youngsters to look after themselves.",
      "(Adapted from Cambridge English First for Schools)",
      "Question 36: Which of the following can be the main idea of the passage?",
      "A. Viewpoints on teenagers' free-time adventures and online games",
      "B. Teenagers' free-time activity preferences and adults' concerns",
      "C. Thorough research on teenagers' online games and outdoor activities",
      "D. Fears and tensions encountered by teenagers and adults' concerns",
      "Question 37: The word fulfilling in paragraph 1 is closest in meaning to",
      "A. devastating",
      "B. satisfying",
      "C. frightening",
      "D. discouraging",
      "Question 38: The word advances in paragraph 2 is closest in meaning to",
      "A. advantages",
      "B. movements",
      "C. developments",
      "D. barriers",
      "Question 39: The word they in paragraph 3 refers to",
      "A. surveyed adults",
      "B. young people",
      "C. older generations",
      "D. outdoor activities",
      "Question 40: According to paragraph 3, the older generations are worried about",
      "A. the young's reliance on virtual reality",
      "B. the young's preferences for outdoor activities",
      "C. the young's ignorance about virtual reality",
      "D. the young's lack of indoor activities",
      "Question 41: Which of the following is NOT TRUE according to the passage?",
      "A. Researchers do not put all the blame on technology for causing teenagers' lack of real-life experiences.",
      "B. One fourth of the surveyed teenagers believed online experiences in their free time were as pleasing",
      "as real life.",
      "Trang 3/4 - Mã dê thi 403",
      "C. The older generations surveyed thought that today's teenagers were more protected than they had",
      "been.",
      "D. The majority of teenagers surveyed enjoyed real outdoor activities in their leisure time.",
      "Question 42: Which of the following can be inferred from the passage?",
      "A. Many adults think that the present world is as dangerous as it used to be.",
      "B. Virtual life is considered to be more and more challenging for teenagers in the present world.",
      "C. Many adults are doubtful about their children's ability to take care of themselves.",
      "D. The majority of teenagers surveyed believed virtual reality was as interesting as the real life.",
      "Mark the letter A, B, C, or D on your answer sheet to indicate the sentence that is closest in meaning to",
      "each of the following questions.",
      "Question 43: Students are not allowed to communicate either by look or by voice in the exam room.",
      "A. Students needn't communicate either by look or by voice in the exam room.",
      "B. Students wouldn't communicate either by look or by voice in the exam room.",
      "C. Students mustn't communicate either by look or by voice in the exam room.",
      "D. Students won't communicate either by look or by voice in the exam room.",
      'Question 44: "I helped the little boy cross the road," said the man.',
      "A. The man said I helped the little boy cross the road.",
      "B. The man said he had helped the little boy cross the road.",
      "C. The man said he would help the little boy cross the road.",
      "D. The man said he helped the little boy cross the road.",
      "Question 45: Ted started learning Japanese five years ago.",
      "A. Ted has learned Japanese for five years.",
      "B. Ted has learned Japanese since he was five years old.",
      "C. Ted started learning Japanese when he was five years old.",
      "D. Ted has started learning Japanese since five years.",
      "Mark the letter A, B, C, or D on your answer sheet to indicate the underlined part that needs correction",
      "in each of the following questions.",
      "Question 46: To show others where they are from, students should wear her uniforms when going",
      "A",
      "B",
      "C",
      "D",
      "to and from school.",
      "Question 47: Our grandfather usually told us interesting stories whenever we come to visit him.",
      "A",
      "B",
      "C",
      "D",
      "Question 48: In their pioneering research, they found that the learning needs of the two groups",
      "A",
      "of learners were quite distinctive from each other, and the control group whose learning needs were",
      "B",
      "C",
      "stronger performed better than the comparative group.",
      "D",
      "Mark the letter A, B, C, or D on your answer sheet to indicate the sentence that best combines each pair",
      "of sentences in the following questions.",
      "Question 49: The AI apps were expensive. He couldn't afford to buy them.",
      "A. If the AI apps had been more expensive, he could have afforded to buy them.",
      "B. If the AI apps had been cheaper, he couldn't have afforded to buy them.",
      "C. If the AI apps had been cheaper, he can't have afforded to buy them.",
      "D. If the AI apps had been less expensive, he could have afforded to buy them.",
      "Question 50: The Vietnamese female athlete had just finished the race. All the spectators at the stadium gave",
      "her a big round of applause.",
      "A. Had it not been for the big round of applause all the spectators at the stadium gave her, the Vietnamese",
      "female athlete couldn't have finished the race.",
      "B. No matter when the Vietnamese female athlete finished the race did all the spectators at the stadium",
      "give her a big round of applause.",
      "C. Barely had the Vietnamese female athlete finished the race when all the spectators at the stadium gave",
      "her a big round of applause.",
      "D. Not until all the spectators at the stadium gave her a big round of applause did the Vietnamese female",
      "athlete finish the race.",
      "HÉT",
      "Trang 4/4 - Mã dê thi 403",
    ],
  };
  const answerKey = {
    1: "C",
    2: "C",
    3: "B",
    4: "B",
    5: "A",
    6: "D",
    7: "B",
    8: "C",
    9: "D",
    10: "A",
    11: "D",
    12: "A",
    13: "C",
    14: "A",
    15: "D",
    16: "D",
    17: "C",
    18: "A",
    19: "C",
    20: "A",
    21: "B",
    22: "B",
    23: "A",
    24: "D",
    25: "D",
    26: "D",
    27: "A",
    28: "D",
    29: "A",
    30: "D",
    31: "D",
    32: "B",
    33: "C",
    34: "D",
    35: "B",
    36: "B",
    37: "B",
    38: "C",
    39: "A",
    40: "A",
    41: "D",
    42: "C",
    43: "C",
    44: "B",
    45: "A",
    46: "C",
    47: "C",
    48: "B",
    49: "D",
    50: "C",
  };

  const parsedQuestions = parseExamText(jsonData.text_lines);

  const navigate = useNavigate();
  const params = useParams();

  const [examCode, setExamCode] = useState("");
  const [numberQuestion, setNumberQuestion] = useState(parsedQuestions.length);
  const [questions, setQuestions] = useState([]);

  const inputNumberRef = useRef();

  const numberQuestionEachColumn = useMemo(() => {
    const rs = roundUpToMultipleOfFour(numberQuestion);
    return Math.max(rs / 4, 4);
  }, [numberQuestion]);

  const mutation = useMutation({
    mutationFn: createquestion,
    onSuccess: () => {
      successToastify("Thêm câu hỏi vào đề thành công");
      navigate("/vi/admin/student/manage-classroom/");
    },
    onError: (error) => console.log(error),
  });

  const handleCreateTest = useCallback(() => {
    if (!examCode) {
      warnToastify("Hãy nhập mã đề");
      return;
    }

    const isValid = questions.every((q) => q.content.trim() !== "");
    if (!isValid) {
      warnToastify("Hãy điền hết câu hỏi");
      return;
    }

    mutation.mutate({ testId: examCode, questions });
  }, [questions, examCode]);

  // Initialize questions once
  useEffect(() => {
    if (parsedQuestions.length === 0) return;

    const updatedQuestions = parsedQuestions.map((q, index) => {
      const correctKey = answerKey[q.id] || "";
      const updatedAnswers = q.answers.map((ans) => ({
        ...ans,
        isCorrect: ans.key.toUpperCase() === correctKey,
      }));
      return { ...q, answers: updatedAnswers };
    });

    setQuestions(updatedQuestions);
  }, [parsedQuestions, answerKey]);

  // Adjust questions if numberQuestion changes
  useEffect(() => {
    setQuestions((prev) => {
      if (prev.length === numberQuestion) return prev;

      if (prev.length < numberQuestion) {
        const additional = Array.from(
          { length: numberQuestion - prev.length },
          (_, i) => ({
            id: prev.length + i + 1,
            content: "",
            answers: [
              { key: "a", content: "", isCorrect: false },
              { key: "b", content: "", isCorrect: false },
              { key: "c", content: "", isCorrect: false },
              { key: "d", content: "", isCorrect: false },
            ],
          })
        );
        return [...prev, ...additional];
      }

      return prev.slice(0, numberQuestion);
    });
  }, [numberQuestion]);

  return (
    <CreateExamStyled>
      <div className="h-full mx-auto">
        <div className="title text-[20px] capitalize font-medium">Tạo đề thủ công</div>

        <div className="bg-white p-4">
          {/* Exam Code */}
          <div className="flex items-center flex-wrap gap-[24px]">
            <div className="form_input">
              <label htmlFor="exam_code" className="title text-[14px] font-medium">Mã đề</label>
              <input
                type="text"
                placeholder="Nhập mã đề"
                id="exam_code"
                className="outline-none border rounded-[6px] px-[12px] py-[9px]"
                value={examCode}
                onChange={(e) => setExamCode(e.target.value)}
              />
            </div>
          </div>

          {/* Number of Questions */}
          <div className="exam_box mt-3 border rounded-[6px] p-3">
            <div className="flex items-center">
              <p className="text-[16px] font-semibold title mr-6">Phần trắc nghiệm:</p>
              <div className="flex mr-8 items-center gap-3">
                <span className="text-[14px] font-medium title">Số lượng câu hỏi</span>
                <input
                  type="text"
                  className="outline-none border rounded-[6px] px-[12px] py-[9px] w-[64px]"
                  ref={inputNumberRef}
                  defaultValue={numberQuestion}
                />
                <button
                  className="bg_color text-white px-4 py-1 rounded-[10px] cursor-pointer"
                  onClick={() => {
                    const val = inputNumberRef.current.value;
                    if (!val || isNaN(Number(val))) return errorToastify("Hãy nhập 1 chữ số!");
                    const num = Number(val);
                    if (num > 100) return warnToastify("Tối đa 100 câu hỏi");
                    if (num < 10) return warnToastify("Tối thiểu 10 câu hỏi");
                    setNumberQuestion(num);
                  }}
                >
                  OK
                </button>
              </div>
            </div>
          </div>

          {/* Questions Grid */}
          <div className="mt-5 mb-6">
            <div
              className="grid grid-flow-col grid-cols-4 gap-4"
              style={{ gridTemplateRows: `repeat(${numberQuestionEachColumn}, minmax(0, 1fr))` }}
            >
              {questions.map((ques, index) => (
                <div className="question_item" key={index}>
                  <div className="flex items-center">
                    <div className="question_number w-6 mr-2"><span>{ques.id}</span></div>
                    <div className="flex items-center gap-3">
                      {ques.answers.map((c) => (
                        <button
                          type="button"
                          key={`${index}_${c.key}`}
                          className={`question_key rounded-[50%] h-[35px] w-[35px] border flex items-center justify-center uppercase ${
                            c.isCorrect ? "bg-[#1e40ae] text-white" : ""
                          }`}
                        >
                          {c.key}
                        </button>
                      ))}
                      <ViewQuestion data={ques} setQuestions={setQuestions} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex justify-end w-full">
            <button
              className="px-5 py-2 rounded-full bg-[#1e40ae] text-white text-[14px]"
              onClick={handleCreateTest}
            >
              Tạo đề
            </button>
          </div>
        </div>
      </div>
    </CreateExamStyled>
  );
};

const CreateExamStyled = styled.div`
  padding-bottom: 20px;
  max-height: 600px;
  overflow-y: auto;
  ::-webkit-scrollbar { display: none; }
  -ms-overflow-style: none;
  scrollbar-width: none;

  .form_input { display: flex; flex-direction: column; width: calc((100% / 2 - 12px)); }
  .exam_box { box-shadow: rgba(99, 99, 99, 0.2) 0px 2px 8px 0px; }
  .question_key { transition: all 0.1s linear; }
  .question_key:hover { background-color: var(--bg-color); color: white; }
`;

export default CreateExam;