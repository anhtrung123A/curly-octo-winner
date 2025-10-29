import axios from "axios"
import {apiUrl} from "../../configs/apiUrl"
export const create = async(formData) => {
    const response  = await axios.post(`${apiUrl}classroom/create`, formData );
    console.log(response);
    return response;
};
export const getclass = async() => {
    const response  = await axios.get(`${apiUrl}classroom/get-all-classes` );
    console.log(response);
    return response;
};
export const getTests = async(classroomId) => {
    const response  = await axios.get(`${apiUrl}test?classroomId=${classroomId}` );
    console.log(response);
    return response;
};
export const createTest = async(formData) => {
    const response  = await axios.post(`${apiUrl}test/create`, formData );
    console.log(response);
    return response;
};
export const createquestion = async(formData) => {
    const response  = await axios.post(`${apiUrl}question/create`, formData );
    console.log(response);
    return response;
};