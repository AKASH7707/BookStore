import axiosConfig from "./AxiosConfig"
import { baseUrl } from "./BaseUrl"


const getTokenHeader = () => {
    let token = localStorage.getItem('token');
    return (
        {
            authorization : `Bearer ${token}`
        }
    )
}

const getTokenAndMultHeader = () => {
    let token = localStorage.getItem('token');
    return (
        {
            authorization : `Bearer ${token}`,
            "content-type" : 'multipart/form-data'
        }
    )
}

export const registerUser = async (reqBody) => {
    return await axiosConfig("post", `${baseUrl}/register`, reqBody);
}

export const loginUser = async (reqBody) => {
    return await axiosConfig("post", `${baseUrl}/login`, reqBody)
}

export const googleLoginUser = async (reqBody) => {
    return await axiosConfig("post", `${baseUrl}/googleLogin`, reqBody)
}

export const addBook = async (reqBody) => {
    return await axiosConfig("post", `${baseUrl}/addBook`, reqBody, getTokenAndMultHeader())
}

export const getAllBooks = async (searchKey) => {
    return await axiosConfig("get", `${baseUrl}/getAllBooks/?search=${searchKey}`, "", getTokenHeader());
}

export const getLimitedBooks = async () => {
    return await axiosConfig("get", `${baseUrl}/getLimitedBooks`, "");
}

export const getUserDetails = async () => {
    return await axiosConfig("get", `${baseUrl}/getUserDetails`, "", getTokenHeader());
}

export const getSingleBook = async (id) => {
    return await axiosConfig("get", `${baseUrl}/${id}/getSingleBook`, "", getTokenHeader());
}

export const editProfile = async (id, reqBody) => {
    return await axiosConfig("patch", `${baseUrl}/${id}/updateProfile`, reqBody, getTokenAndMultHeader());
}

export const addReview = async (reqBody) => {
    return await axiosConfig("post", `${baseUrl}/addReview`, reqBody);
}

export const getAllReviews = async (reqBody) => {
    return await axiosConfig("get", `${baseUrl}/getAllReviews`, reqBody);
}

export const buyBook = async (id) => {
    return await axiosConfig("post", `${baseUrl}/${id}/buyBook`, "", getTokenHeader());
}

export const getBoughtBooks = async (reqBody) => {
    return await axiosConfig("get", `${baseUrl}/getBoughtBooks`, reqBody, getTokenHeader());
}

export const getSoldBooks = async (reqBody) => {
    return await axiosConfig("get", `${baseUrl}/getSoldBooks`, reqBody, getTokenHeader());
}

export const deleteBook = async (id) => {
    return await axiosConfig("delete", `${baseUrl}/${id}/deleteBook`, "", getTokenHeader());
}

export const adminGetAllUsers = async (reqBody) => {
    return await axiosConfig("get", `${baseUrl}/adminGetAllUsers`, reqBody, getTokenHeader());
}

export const userDelete = async (id) => {
    return await axiosConfig("delete", `${baseUrl}/${id}/userDelete`, "", getTokenHeader());
}