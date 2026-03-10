import instance from "./axios.config";
import type { RequestTypes } from "types";

export async function getRequest(
    {
        endpoint = ""
    } : RequestTypes
){
        const request = await instance.get(endpoint);
        return request.data;
}

export async function postRequest(
    {
        endpoint = "",
        formData
    }: RequestTypes
){
    const response = await instance.post(endpoint,formData)
    return response;
}