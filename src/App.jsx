
import { useCallback, useEffect, useRef, useState } from 'react'
import './styles/tron.css'

function App() {
  const audioRef = useRef(null)
  const [playing, setPlaying] = useState(false)
  const [error, setError] = useState('')

  // Attempt to resume audio if user presses Space or Enter
  useEffect(() => {
    const onKey = async (e) => {
      if (e.code === 'Space' || e.code === 'Enter') {
        e.preventDefault()
        await handleEnter()
      }
      if (e.code === 'Escape') {
        if (audioRef.current && !audioRef.current.paused) {
          audioRef.current.pause()
          setPlaying(false)
        }
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const handleEnter = useCallback(async () => {
    setError('')
    try {
      if (audioRef.current) {
        // Ensure volume is a bit gentle by default
        audioRef.current.volume = 0.65
        await audioRef.current.play()
        setPlaying(true)
      }
    } catch (err) {
      console.warn('Audio play failed', err)
      setError('No se pudo iniciar el audio automáticamente. Haz clic de nuevo o revisa el archivo en /public/assets/the-grid.mp3')
    }
  }, [])

  return (
    <div className="grid-wrapper">
      {/* Visual layers */}
      <div className="tron-grid" aria-hidden="true" />
      <div className="horizon" aria-hidden="true" />
      <div className="scanlines" aria-hidden="true" />
      <div className="rings" aria-hidden="true">
        <span></span>
        <span></span>
        <span></span>
      </div>

      {/* Main content */}
      <main>
        <h1 className="title">THE GRID</h1>
        <p className="subtitle">Bienvenido al sistema</p>
        <button className="cta" onClick={handleEnter}>
          {playing ? 'Disfruta el viaje' : 'Entrar al Grid'}
        </button>
        <div className="hint">
          {playing ? 'Presiona Esc para pausar' : 'Pulsa Enter o Espacio para comenzar'}
          {error ? ` · ${error}` : ''}
        </div>
      </main>

      {/* Background music: place a file at /public/assets/the-grid.mp3 */}
      <audio ref={audioRef} src="/assets/the-grid.mp3" loop preload="auto" />


    </div>
  )
}

export default App
