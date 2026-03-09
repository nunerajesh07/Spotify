import { useState } from 'react'
import Cookies from 'js-cookie'
import { useNavigate, Navigate } from 'react-router-dom'
import Loader from '../Loader'
import './index.css'

const loderView = {
    initial: "INITIAL",
    inProgress: "INPROGRESS",
    success: "SUCCESS",
    failure: "FAILURE"
}
const Login = () => {



    const token = Cookies.get('jwt_token')
    if (token) {
        return <Navigate to="/" />
    }

    const [username, setUsername] = useState("")
    const [password, setPassword] = useState("")
    const [errMsg, setErrMsg] = useState("")
    const [loaderStatus, setLoaderStatus] = useState(loderView.initial)
    const navigate = useNavigate()

    const userInput = (event) => {
        setUsername(event.target.value)
    }
    const passwordInput = (event) => {
        setPassword(event.target.value)
    }
    const Submit = (JwtToken) => {
        Cookies.set('jwt_token', JwtToken, { expires: 7 })
        navigate('/')
        console.log(JwtToken)
    }

    const onSubmit = async (event) => {
        event.preventDefault()
        setLoaderStatus(loderView.inProgress)
        const object = {
            username, password
        }
        const options = {
            method: "POST",
            body: JSON.stringify(object)
        }
        const response = await fetch("https://apis.ccbp.in/login", options)
        const data = await response.json()

        console.log(data)
        if (response.ok) {
            Submit(data.jwt_token)
        }
        else {
            setErrMsg(data.error_msg)
            setLoaderStatus(loderView.failure)
        }
    }
    const render = () => {
        return (
            <div className='form-container'>
                <form onSubmit={onSubmit} className='login-form'>
                    <div className="logo-container">
                        <img src="https://res.cloudinary.com/dszpqatp5/image/upload/v1772100320/music_ikruqn.png" alt="Spotify Logo" className="logo-image" />
                        <h3>Spotify</h3>
                    </div>
                    <div className="input-group">
                        <label htmlFor="username">USERNAME</label>
                        <input onChange={userInput} type="text" id="username" className='login-input' placeholder='Username' />
                    </div>
                    <div className="input-group">
                        <label htmlFor="password">PASSWORD</label>
                        <input onChange={passwordInput} type="password" id="password" className='login-input' placeholder='Password' />
                    </div>
                    <p>{errMsg}</p>
                    <button type="submit" className='login-button'>Login</button>
                </form>
            </div>
        )

    }
    const status = () => {
        switch (loaderStatus) {
            case loderView.inProgress:
                return <Loader />
            default:
                return render()
        }
    }

    return (
        <div>
            {status()}
        </div>
    )
}

export default Login