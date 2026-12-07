import React, { useEffect, useRef } from 'react'
import { loadAudioAndBeats, getAudio } from '../utils/AudioManager'

const GAME_LOOP_FPS = 1; 
const FRAME_DELAY_MS = 1000 / GAME_LOOP_FPS;
const BASE_FONT_SIZE = 16 

function isAudioPlaying(audio) {
  if (!audio) return false
  return !audio.ended
}

export default function AppUI({ motionValue, isGameActive, isAutoMode, setIsAutoMode }) {
  const audioStarted = useRef(false)
  const motionValRef = useRef(0) 

  useEffect(() => {
    motionValRef.current = motionValue
  }, [motionValue])

  useEffect(() => {
    const setup = async () => {
      if (typeof loadAudioAndBeats === 'function') {
         await loadAudioAndBeats()
      }
    }
    setup()
  }, [])

  useEffect(() => {
    let timerId = null 
    const audio = getAudio()
    if (audio) {
      audio.volume = 0.1; 
    }

    const loop = () => {
      if (motionValRef.current > 0 && !audioStarted.current) {
        const activeAudio = getAudio()
        if (activeAudio) {
          audioStarted.current = true
        }
      }
      timerId = setTimeout(loop, FRAME_DELAY_MS)
    }

    loop()
    return () => clearTimeout(timerId)
  }, [isGameActive])

  return (
    <>
      {/* CAMERA TOGGLE BUTTON - FORCE ANCHORED TO TOP LEFT */}
      <div className="efst-spin-wrap">
        <button
          type="button"
          className="efst-spin-btn"
          onClick={() => setIsAutoMode(!isAutoMode)}
          style={{
            backgroundColor: isAutoMode ? 'rgba(100, 200, 100, 0.8)' : 'rgba(200, 100, 100, 0.8)',
          }}
        >
          {isAutoMode ? '⏸️ Stop Spin' : '▶️ Auto Spin'}
        </button>
      </div>

      {/* Bottom Center: Explore Title */}
      <div className="efst-title-card">
        <div className="efst-title-main">Explore Four Seasons Town</div>
        <div className="efst-title-sub">
          🖱️ Drag / Pinch • ⌨️ Arrows
        </div>
      </div>

      {/* Bottom Right: Source Link */}
      <div className="efst-source-card">
        <div>🔐 Have fun!</div>
        <a href="https://github.com/funnyone7436/ExploreFourSeasonsTown" target="_blank" rel="noreferrer" style={{ color: '#61dafb' }}>🔍 View full source</a>
      </div>
    </>
  )
}