import DashboardPage from "~/dashboard/DashboardPage"
import { useState } from "react"
import { Logout } from "services/AuthService";
export default function Dashboard(){
    const [isOptionOpen,setOptionOpen] = useState<boolean>(false);
    const toggleOption = () => setOptionOpen(!isOptionOpen)
    const handleLogout = async () => {
        const action = confirm("Are you sure you want to logout?");
        if(!action){
            setOptionOpen(false);
            return;
        }
        const response = await Logout();
        if(response){
            setOptionOpen(false);
            location.reload();
        }
        alert('Failed to logout');
    }
    return (
            <DashboardPage toggleOption={toggleOption}
                            handleLogout={handleLogout}
                            isOptionOpen={isOptionOpen}
            />
    )
}