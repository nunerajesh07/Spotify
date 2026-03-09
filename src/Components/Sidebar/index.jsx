import React from 'react'
import Cookies from 'js-cookie'
import './index.css'
import { useNavigate } from 'react-router-dom'
const Sidebar = () => {
    const token = Cookies.get('jwt_token')
    const onLogout = () => {
        Cookies.remove('jwt_token')
        navigate("/login")

    }
    const navigate = useNavigate()
    const goHome = () => {
        navigate("/")
    }
    return (
        <div className="sidebar">
            <div className="logo-container" onClick={goHome}>
                <img
                    src="https://res.cloudinary.com/dszpqatp5/image/upload/v1772100320/music_ikruqn.png"
                    alt="website logo"
                    className="logo"
                />
            </div>

            <button className="logout-button" onClick={onLogout}>
                <img
                    src="https://res.cloudinary.com/dszpqatp5/image/upload/v1772703004/Frame_105_ax20uz.png"
                    alt="logout"
                    className="logout-icon" />
            </button>
        </div>
    )
}

export default Sidebar