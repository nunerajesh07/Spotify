import React from 'react'
import { Link } from 'react-router-dom'
import './index.css'

const FeaturedPlaylists = (props) => {
    const { playlist } = props
    return (
        <li className="playlist-card">
            <Link to={`/playlist/${playlist.id}`} className="playlist-link">

                <img
                    src={playlist.images[0].url}
                    alt="featured playlist"
                    className="playlist-image"
                />

                <p className="playlist-name">
                    {playlist.name}
                </p>

            </Link>
        </li>
    )
}

export default FeaturedPlaylists