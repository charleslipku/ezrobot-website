import { useEffect, useRef, useState } from 'react'
import { Pause, Play } from 'lucide-react'

const HeroVideo = ({ src, poster }) => {
  const videoRef = useRef(null)
  const enabled = useRef(false)
  const visible = useRef(true)
  const [playing, setPlaying] = useState(false)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    const video = videoRef.current
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    enabled.current = !motion.matches
    const sync = () => {
      const anotherFilmPlaying = [...document.querySelectorAll('video')].some(
        film => film !== video && !film.paused && !film.ended
      )
      if (enabled.current && visible.current && !document.hidden && !anotherFilmPlaying) {
        video.play().catch(() => setPlaying(false))
      } else {
        video.pause()
      }
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible.current = entry.isIntersecting
      sync()
    }, { threshold: 0.1 })
    observer.observe(video)
    const onMotionChange = () => {
      enabled.current = !motion.matches
      sync()
    }
    motion.addEventListener('change', onMotionChange)
    document.addEventListener('visibilitychange', sync)
    sync()
    return () => {
      observer.disconnect()
      motion.removeEventListener('change', onMotionChange)
      document.removeEventListener('visibilitychange', sync)
      video.pause()
    }
  }, [])

  const toggle = () => {
    const video = videoRef.current
    if (!video.paused) {
      enabled.current = false
      video.pause()
    } else {
      enabled.current = true
      document.querySelectorAll('video').forEach(film => {
        if (film !== video) film.pause()
      })
      video.play().catch(() => setPlaying(false))
    }
  }

  return <>
    <img className="hero-image" src={poster} alt="" fetchPriority="high" />
    {!failed && <video className="hero-image hero-video" ref={videoRef} src={src}
      poster={poster} muted loop playsInline preload="metadata" aria-hidden="true" tabIndex={-1}
      onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)}
      onError={() => setFailed(true)} />}
    {!failed && <button className="hero-video-toggle" type="button" onClick={toggle}
      aria-label={playing ? 'Pause background video' : 'Play background video'}>
      {playing ? <Pause size={16} /> : <Play size={16} />}
      <span>{playing ? 'Pause motion' : 'Play motion'}</span>
    </button>}
  </>
}

export default HeroVideo
