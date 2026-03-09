import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import Cookies from 'js-cookie'
import Loader from '../Loader'
import Sidebar from '../Sidebar'
import AudioContext from '../AudioContext'
import { useContext } from 'react'
import './index.css'
const LoaderView = {
    initial: "INITIAL",
    inProgress: "INPROGRESS",
    success: "SUCCESS",
    failure: "FAILURE"
}

const PlaylistDetails = () => {
    const [loaderStatus, setLoaderStatus] = useState(LoaderView.initial)
    const [playlistDetails, setPlayListDetails] = useState({})

    const { playTrack } = useContext(AudioContext)

    const token = Cookies.get('jwt_token')
    const { playlistId } = useParams()


    const getPlaylistDetails = async () => {
        setLoaderStatus(LoaderView.inProgress)
        const url = `https://apis2.ccbp.in/spotify-clone/playlists-details/${playlistId}`
        const options = {
            method: "GET",
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
        const response = await fetch(url, options)
        if (response.ok) {
            const data = await response.json()
            setPlayListDetails(data)
            setLoaderStatus(LoaderView.success)
        }
        else {
            setLoaderStatus(LoaderView.failure)
        }
    }
    const renderPlaylistDetails = () => {

        const { images, name, description, tracks } = playlistDetails
        if (!tracks) return null

        return (
            <div className="playlist-page">

                <div className="playlist-header">

                    <img
                        src={images?.[0]?.url}
                        alt="playlist"
                        className="playlist-image"
                    />

                    <div className="playlist-info">
                        <p className="playlist-type">Editor's picks</p>

                        <h1 className="playlist-title">{name}</h1>

                        <p className="playlist-owner">{description}</p>
                    </div>

                </div>

                <div className="tracks-header">
                    <p>#</p>
                    <p>Track</p>
                    <p>Album</p>
                    <p>Time</p>
                    <p>Artist</p>
                    <p>Added</p>
                </div>


                <ul className="tracks-list">

                    {tracks.items.map((each, index) => {

                        const track = each.track

                        if (!track.preview_url) return null
                        return (

                            <li
                                key={track.id}
                                className="track-row"

                                onClick={() => playTrack(track)} // ⭐ PLAY TRACK
                            >

                                <p>{index + 1}</p>
                                <p>{track.name}</p>
                                <p>{track.album.name}</p>
                                <p>02:55</p>
                                <p>{track.artists[0].name}</p>
                                <p>2 months ago</p>

                            </li>

                        )
                    })}

                </ul>

            </div>
        )
    }


    useEffect(() => {
        getPlaylistDetails()
    }, [])

    const status = () => {
        switch (loaderStatus) {
            case LoaderView.inProgress:
                return <Loader />
            case LoaderView.success:
                return renderPlaylistDetails()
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

export default PlaylistDetails