import { NavArrowDownSolid} from "iconoir-react"
import SELF_IMAGE from "../../public/images/SELF_IMAGE.jpg"
import type { DashboardTypes } from "types"
import "./dashboard.css"
export default function DashboardPage({ toggleOption , handleLogout , isOptionOpen }:DashboardTypes){
    return (
        <>
            <header>
                <nav>
                    <div className="user-info">
                        <div className="user-icon">
                            <img src={SELF_IMAGE} /> 
                        </div>
                        <span className="user-name">Jayvee Hidlao</span>
                        <div className="settings">
                            <NavArrowDownSolid className="arrow-down" onClick={toggleOption}/>
                            <div className="options" style={{ display: !isOptionOpen ? 'none' : 'flex'}}>
                                <ul>
                                    <li>
                                        <a onClick={handleLogout}>Logout </a>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </nav>
            </header>
        </>
    )
}