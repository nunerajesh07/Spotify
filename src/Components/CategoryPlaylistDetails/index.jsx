import { useEffect, useState } from "react"
import Cookies from "js-cookie"
import { Link, useParams } from "react-router-dom"
import Sidebar from "../Sidebar"
import Loader from "../Loader"
import './index.css'

const LoaderView = {
    initial: "INITIAL",
    inProgress: "INPROGRESS",
    success: 'SUCCESS',
    failure: "FAILURE"
}

const CategoryPlaylistDetails = () => {

    const [loaderStatus, setLoaderStatus] = useState(LoaderView.initial)
    const [categoryPlaylist, setCategoryPlaylist] = useState([])
    const { categoryId } = useParams()

    const getCategoryPlaylist = async () => {
        setLoaderStatus(LoaderView.inProgress)
        const url = `https://apis2.ccbp.in/spotify-clone/category-playlists/${categoryId}`
        const token = Cookies.get('jwt_token')
        const options = {
            method: "GET",
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
        const response = await fetch(url, options)
        if (response.ok) {
            const data = await response.json()
            setCategoryPlaylist(data)
            setLoaderStatus(LoaderView.success)
        }
        else {
            setLoaderStatus(LoaderView.failure)
            console.log("Failed to fetch")
        }
    }

    useEffect(() => {
        getCategoryPlaylist()
    }, [])

    const renderSuccessView = () => {
        return (
            <div className="category-details-container">
                <Sidebar />
                <div className="category-details-content">
                    <h1>Category Playlists</h1>
                    <ul className="category-playlists-list">
                        {categoryPlaylist.playlists.items.map((playlist) => (
                            <li key={playlist.id} className="category-playlist-item">
                                <Link to={`/playlist/${playlist.id}`} className="category-playlist-link">
                                    <img src={playlist.images[0].url} alt="playlist" className="category-playlist-image" />
                                    <div>
                                        <p className="category-playlist-name">{playlist.name}</p>
                                        <p className="category-playlist-tracks">{playlist.tracks.total} Tracks</p>
                                    </div>
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>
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

export default CategoryPlaylistDetails