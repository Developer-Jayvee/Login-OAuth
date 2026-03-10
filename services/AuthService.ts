import { getRequest, postRequest } from "util/request.handler";
import { TOKEN_NAME, USER_INFO } from "constant";
import type { LoginTypes , GooogleCallBackTypes } from "types";
 

export async function Logout() {
    const response = await postRequest({ endpoint: 'logout' });
    if (response) {
        localStorage.removeItem(TOKEN_NAME);
        localStorage.removeItem(USER_INFO);
        return true;
    }
    return false;
}
export async function LoginService({ formData }: LoginTypes) {
    try {
        const response = await postRequest({ endpoint: 'login', formData: formData });
        if (!response) return alert(response)
        localStorage.setItem(TOKEN_NAME, response.data.token);
        localStorage.setItem(USER_INFO, response.data.user);
    } catch (error: any) {
        return error.message;
    }
}
export async function GoogleCallBackService({ location }: GooogleCallBackTypes) {
    const response = await getRequest({ endpoint: `auth/google/callback${location}` });
    if (!response) return false;
    localStorage.setItem(TOKEN_NAME, response.token);
    localStorage.setItem(USER_INFO, response.user);
    return response
}
export async function HandleGoogleOauth() {
    const response = await getRequest({ endpoint: '/auth/google' });
    return response.url;
}