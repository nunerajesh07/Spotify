import { useState, useEffect } from "react"
import Cookies from "js-cookie"
import Loader from "../Loader"
import FeaturedPlaylists from "../FeaturedPlaylists"
import Categories from "../Categories"
import NewRelease from "../NewRelease"
import Sidebar from "../Sidebar"
import './index.css'

const loderView = {
    initial: "INITIAL",
    inProgress: "INPROGRESS",
    success: "SUCCESS",
    failure: "FAILURE"
}

const Home = () => {
    const featuredPlaylistsApiUrl = "https://apis2.ccbp.in/spotify-clone/featured-playlists"
    const categoriesApiUrl = "https://apis2.ccbp.in/spotify-clone/categories"
    const newReleasesApiUrl = "https://apis2.ccbp.in/spotify-clone/new-releases"

    const [loaderStatus, setLoaderStatus] = useState(loderView.initial)
    const [featuredPlaylists, setFeaturedPlayList] = useState([])
    const [categoriesList, setCategories] = useState([])
    const [newRelease, setNewRelease] = useState([])



    const fetchUrl = async () => {
        const jwtToken = Cookies.get("jwt_token")
        setLoaderStatus(loderView.inProgress)
        const options = {
            method: "GET",
            headers: {
                Authorization: `Bearer ${jwtToken}`
            }
        }

        const FeaturedRes = await fetch(featuredPlaylistsApiUrl, options)
        const CategoryRes = await fetch(categoriesApiUrl, options)
        const NewReleaseRes = await fetch(newReleasesApiUrl, options)


        if (FeaturedRes.ok && CategoryRes.ok && NewReleaseRes.ok) {
            const FeaturedData = await FeaturedRes.json()
            const CategoryData = await CategoryRes.json()
            const NewReleaseData = await NewReleaseRes.json()

            setFeaturedPlayList(FeaturedData.playlists.items)
            setCategories(CategoryData.categories.items)
            setNewRelease(NewReleaseData.albums.items)

            setLoaderStatus(loderView.success)
        }
        else {
            setLoaderStatus(loderView.failure)
        }
    }

    const renderFeaturedList = () => (
        <div className="section-container">

            <h1 className="section-title">Editor's picks</h1>

            <ul className="card-grid">
                {featuredPlaylists.map(each => (
                    <FeaturedPlaylists key={each.id} playlist={each} />
                ))}
            </ul>

        </div>
    )

    const renderCategories = () => (
        <div className="section-container">
            <h1 className="section-title">Genres & Moods</h1>
            <ul className="card-grid">
                {categoriesList.map(each => (
                    <Categories key={each.id} categoryList={each} />
                ))}
            </ul>

        </div>
    )

    const renderNewRelease = () => (
        <div className="section-container">
            <h1 className="section-title">New releases</h1>
            <ul className="card-grid">
                {newRelease.map(each => (
                    <NewRelease key={each.id} newReleaseList={each} />
                ))}
            </ul>

        </div>
    )

    const status = () => {
        switch (loaderStatus) {
            case loderView.inProgress:
                return <Loader />
            case loderView.success:
                return (
                    <div className="home-layout">
                        <Sidebar />
                        <div className="home-content">
                            {renderFeaturedList()}
                            {renderCategories()}
                            {renderNewRelease()}
                        </div>

                    </div>
                )
            default:
                return null
        }
    }

    useEffect(() => {
        fetchUrl()
    }, [])


    return (
        status()
    )
}

export default Home