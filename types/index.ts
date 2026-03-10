
export type FormDataTypes = {
    email:string;
    password:string;
}
export type RequestTypes = {
    endpoint?:string;
    formData?:object;
}
export type LoginTypes = {
    formData: FormDataTypes
}
export type GooogleCallBackTypes = {
    location: string;
}
export type DashboardTypes = {
    toggleOption: () => void;
    handleLogout:() => void;
    isOptionOpen:boolean;
}

export type ErrorTypes = {
    email:string;
    password:string;
}
export type LoginPageTypes = {
    handleGoogleLogin: () => void;
    handleLogin: () => void;
    handleInputs: (val:string , key: keyof FormDataTypes) => void;
    canLogin:boolean;
    errorMessage: ErrorTypes;
}