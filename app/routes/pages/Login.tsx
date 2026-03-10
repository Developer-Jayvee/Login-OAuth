import LoginPage from "../../login/LoginPage";
import { HandleGoogleOauth, LoginService } from "services/AuthService";
import type { FormDataTypes } from "types";
import { useEffect, useState } from "react"

export default function Login() {
    const [errorMessage, setErrorMessage] = useState<FormDataTypes>({
        email: "",
        password: ""
    });
    const [canLogin, setCanLogin] = useState<boolean>(false);
    const [formData, setFormData] = useState<FormDataTypes>({
        email: "",
        password: ""
    });
    const clearFields = () => setFormData({ email: "", password: "" });
    const handleLogin = async () => {
        try {
            const response = await LoginService({ formData: formData });
            if (!response) return alert(response)
            alert('Successfully login');
            clearFields();
        } catch (error: any) {
            alert(error.message);
        }
    }
    const validateEmail = (email:string) => {
        return email
            .toLowerCase()
            .match(
                /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|.(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/
            );
    };
    useEffect(() => {
        const computeFields = () => {
            if(!validateEmail(formData.email)){
                setCanLogin(false)
            }else{
                setCanLogin(formData.email.length === 0 || formData.password.length === 0 ? false : true)
            }
        }
        computeFields();
    }, [formData]);
    const handleInputs = (val: string, key: keyof FormDataTypes) => {
        setFormData(
            prev => ({
                ...prev,
                [key]: val
            })
        );
    }
    const handleGoogleLogin = async () => {
        const url = await HandleGoogleOauth();
        window.open(url, "_blank", "width=600,height=400,top=100,left=100,resizable=yes,scrollbars=yes");
    }
    return (
        <LoginPage canLogin={canLogin}
            errorMessage={errorMessage}
            handleGoogleLogin={handleGoogleLogin}
            handleLogin={handleLogin}
            handleInputs={handleInputs}
        />
    )
}