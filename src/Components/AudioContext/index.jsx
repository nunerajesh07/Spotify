
import React from "react"

const AudioContext = React.createContext({
    currentTrack: null,
    playTrack: () => { },
})

export default AudioContext