import { useId, useRef, useState } from 'react'
import { Play, ArrowUpRight } from 'lucide-react'

// Full videos are requested only when a visitor chooses to play them.
const VideoPlayer = ({ src, poster, title, duration, variant = '' }) => {
  const videoRef = useRef(null)
  const [started, setStarted] = useState(false)
  const [error, setError] = useState(false)
  const titleId = useId()

  const play = async () => {
    const video = videoRef.current
    setStarted(true)
    video.controls = true
    try {
      await video.play()
      video.focus()
    } catch {
      // Browser autoplay policy may require a second gesture on native controls.
      video.focus()
    }
  }

  return (
    <div className={`film ${variant}`}>
      <video ref={videoRef} src={src} poster={poster}
        playsInline preload="none" controls={started} tabIndex={started ? 0 : -1}
        aria-labelledby={titleId}
        onPlay={(event) => {
          const activeVideo = event.currentTarget
          document.querySelectorAll('video').forEach((video) => {
            if (video !== activeVideo) video.pause()
          })
        }}
        onError={() => setError(true)}>
        Your browser does not support embedded video. Open the video using the link below.
      </video>
      {!started && (
        <button type="button" className="film-play" onClick={play} aria-label={`Play ${title}`}>
          <span className="play-circle"><Play size={24} fill="currentColor" /></span>
          <span><strong id={titleId}>{title}</strong><span>Play film / {duration}</span></span>
          <ArrowUpRight className="film-arrow" size={24} />
        </button>
      )}
      {started && <span id={titleId} className="sr-only">{title}</span>}
      {error && <p className="film-error" role="alert">Unable to load this video. <a href={src}>Open video directly</a></p>}
      <noscript><a href={src}>Watch {title}</a></noscript>
    </div>
  )
}

export default VideoPlayer
