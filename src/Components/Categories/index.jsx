import React from 'react'
import "./index.css"
import { Link } from 'react-router-dom'

const Categories = (props) => {

    const { categoryList } = props

    return (
        <li className="category-card">
            <Link
                to={`/category/${categoryList.id}/playlists`}
                className="category-link"
            >

                <img
                    src={categoryList.icons[0].url}
                    alt="category"
                    className="category-image"
                />

                <p className="category-name">
                    {categoryList.name}
                </p>

            </Link>
        </li>
    )
}

export default Categories