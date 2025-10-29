import axios from "axios"
import {apiUrl} from "../../configs/apiUrl"

export const getclass = async() => {
    const response  = await axios.get(`${apiUrl}classroom/get-all-classes` );
    console.log(response);
    return response;
};
export const findClass = async(classroomId) => {
    const response  = await axios.get(`${apiUrl}classroom/${classroomId}` );
    console.log(response);
    return response;
};
export const getTests = async(classroomId) => {
    const response  = await axios.get(`${apiUrl}test?classroomId=${classroomId}` );
    console.log(response);
    return response;
};