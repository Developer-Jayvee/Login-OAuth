import "./login.css"
import type { FormDataTypes, LoginPageTypes } from "types";
export default function LoginPage({ handleGoogleLogin, handleLogin, handleInputs, errorMessage, canLogin }: LoginPageTypes) {
    return (
        <div className=" login-container">
            <h1>Welcome to OAuth</h1>
            <p>Laravel + React application for OAuth</p>
            <div className="input-group button-custom">
                <button className="custom" onClick={handleGoogleLogin}>
                    <span className="btn-icon">
                        <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/google/google-original.svg" />
                    </span>
                    <span className="btn-text">with Google</span>
                </button>
            </div>
            <div className="signin-with-text">
                <div>
                    or sign in with
                </div>
            </div>
            <hr />
            <div className="input-group">
                <label>Email</label>
                <input type="text" onChange={e => handleInputs(e.target.value, 'email')} placeholder="Input your email" />
                <p className="error-label">{errorMessage.email}</p>
            </div>
            <div className="input-group">
                <label>Password</label>
                <input type="password" onChange={e => handleInputs(e.target.value, 'password')} placeholder="Input your password" />
                <p className="error-label">{errorMessage.password}</p>
            </div>
            <div className="input-group">
                <button className="signin-btn" onClick={handleLogin} disabled={!canLogin}>Sign In</button>
            </div>
        </div>
    )
}