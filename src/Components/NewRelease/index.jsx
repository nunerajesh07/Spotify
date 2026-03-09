import React from 'react'
import { Link } from 'react-router-dom'
import './index.css'

const NewRelease = (props) => {
    const { newReleaseList } = props
    return (
        <li className="album-card">
            <Link
                to={`/album/${newReleaseList.id}`}
                className="album-link"
            >
                <img
                    src={newReleaseList.images[0].url}
                    alt="new release album"
                    className="album-image"
                />

                <p className="album-name">
                    {newReleaseList.name}
                </p>
            </Link>
        </li>
    )
}

export default NewRelease
