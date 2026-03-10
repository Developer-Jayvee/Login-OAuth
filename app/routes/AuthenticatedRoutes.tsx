import { useEffect, useState } from "react";
import { Navigate, Outlet, useLocation } from "react-router";
import { TOKEN_NAME } from "../../constant/index";

export default function AuthenticatedRoutes() {
    const location = useLocation();
    const [isAuthenticated , setAuthenticated] = useState<boolean| null>(null);

    useEffect( () => {
        const token = localStorage.getItem(TOKEN_NAME);
        setAuthenticated(!!token)
    },[location]);
    if(isAuthenticated === null){
        return null;
    }
    return isAuthenticated ? <Outlet/> : <Navigate to="/" state={{ from:location }} replace />
}