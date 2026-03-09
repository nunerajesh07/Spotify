import Cookies from "js-cookie"
import { useState, useEffect } from "react"
import { useParams } from 'react-router-dom'
import Loader from "../Loader"
import Sidebar from "../Sidebar"
import AudioContext from "../AudioContext"
import './index.css'

const LoaderView = {
    initial: "INITIAL",
    inProgress: "INPROGRESS",
    success: "SUCCESS",
    failure: "FAILURE"
}

const AlbumDetails = () => {

    const [albumList, setAlbumList] = useState([])
    const [loaderStatus, setLoaderStatus] = useState(LoaderView.initial)

    const token = Cookies.get('jwt_token')
    const { albumId } = useParams()

    const getAlbumDetails = async () => {
        const url = `https://apis2.ccbp.in/spotify-clone/album-details/${albumId}`
        const options = {
            method: "GET",
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
        const response = await fetch(url, options)
        if (response.ok) {
            const data = await response.json()
            console.log(data)
            setAlbumList(data)
            setLoaderStatus(LoaderView.success)
        }
        else {
            setLoaderStatus(LoaderView.failure)
        }
    }
    useEffect(() => {
        getAlbumDetails()
    }, [])


    const renderSuccessView = () => {
        const { name, images, artists, tracks } = albumList
        return (
            <div className="album-container">
                <div className="album-header">
                    <img
                        src={images?.[0]?.url}
                        alt="album"
                        className="album-image"
                    />
                    <div>
                        <h1>{name}</h1>
                        <p>{artists?.[0]?.name}</p>
                    </div>
                </div>
                <ul className="track-list">
                    {tracks.items.map((track, index) => (
                        <li key={track.id} className="track-row">
                            <p>{index + 1}</p>
                            <p>{track.name}</p>
                            <p>
                                {Math.floor(track.duration_ms / 60000)}:
                                {Math.floor((track.duration_ms % 60000) / 1000)
                                    .toString()
                                    .padStart(2, "0")}
                            </p>
                        </li>
                    ))}
                </ul>
            </div>
        )
    }
    const status = () => {
        switch (loaderStatus) {
            case LoaderView.inProgress:
                return <Loader />
            case LoaderView.success:
                return renderSuccessView()
            case LoaderView.failure:
                return <p>Loading Failed</p>
            default:
                return null
        }
    }
    return (
        <div>
            <Sidebar />
            {status()}
        </div>
    )
}

export default AlbumDetails