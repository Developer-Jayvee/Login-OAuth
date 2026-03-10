import { useEffect, useState } from "react"
import { useLocation } from "react-router";
import { GoogleCallBackService } from "services/AuthService";

export default function GoogleCallback(){
    const location = useLocation();
    useEffect( () => {
        const executeCallback = async () => {
            const response = await GoogleCallBackService({location : location.search});
            if(response) return window.close();
            alert('Failed to redirect');
        } 
        executeCallback()
    },[location.pathname]);
    return (
        <>
            <h1>Redirecting...</h1>
        </>
    )
}