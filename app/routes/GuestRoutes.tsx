import { useEffect, useState } from "react";
import { Navigate, Outlet, useLocation } from "react-router";
import {
    TOKEN_NAME,
    USER_INFO
} from "../../constant/index";
export default function GuestRoutes(){
    const location = useLocation();
    const [isAlreadyLogin , setAlreadyLogin] = useState<boolean | null>(null);


    useEffect( () => {
        const token = localStorage.getItem(TOKEN_NAME);
        if(token){
            setAlreadyLogin(true);
        }
    },[location]);

    if(typeof window !== "undefined"){
        window.addEventListener("storage" , (e) => {
           const tokenRequired = [TOKEN_NAME , USER_INFO];
           if(e.key && tokenRequired.includes(e.key)){
                setAlreadyLogin(true);
                return <Navigate to="/dashboard" replace />
           } 
        });
    }
    if(location.pathname === "/" && isAlreadyLogin){
        return <Navigate to="/dashboard" replace />
    }
    return <Outlet/>
}