
import Login from './Components/Login'
import Home from './Components/Home'
import ProtectedRoute from './Components/ProtectedRoute'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import PlaylistDetails from './Components/PlaylistDetails'
import CategoryPlaylistDetails from './Components/CategoryPlaylistDetails'
import NotFound from './Components/Notfound'
import AlbumDetails from './Components/AlbumDetails'
import AudioContext from './Components/AudioContext'
import { useState } from 'react'

const App = () => {

    const [currentTrack, setCurrentTrack] = useState(null)

    const playTrack = (track) => {
        setCurrentTrack(track)
    }


    return (
        <div>
            <BrowserRouter>
                <AudioContext.Provider value={{ currentTrack, playTrack }}>
                    <Routes>
                        <Route path="/" element={<ProtectedRoute> <Home /> </ProtectedRoute>} />
                        <Route path='/login' element={<Login />} />
                        <Route path='/playlist/:playlistId' element={<ProtectedRoute> <PlaylistDetails /> </ProtectedRoute>} />
                        <Route path='/category/:categoryId/playlists' element={<ProtectedRoute> <CategoryPlaylistDetails /> </ProtectedRoute>} />
                        <Route path='/album/:albumId' element={<ProtectedRoute> <AlbumDetails /> </ProtectedRoute>} />
                        <Route path='*' element={<NotFound />} />
                    </Routes>
                </AudioContext.Provider>
            </BrowserRouter>
        </div>
    )
}

export default App