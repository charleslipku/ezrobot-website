import { useEffect, useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import usePageTitle from '../hooks/usePageTitle'

// The page is a chat box: it frames EVA's website chat (talk only, it runs nothing). To control a robot, EVA runs on
// the visitor's own computer; the link `eva` prints (https://ezrobot.ai/eva#port=8765&k=...) frames that local chat.
// The access key stays in the URL fragment: it is never sent to this site.
const PUBLIC_CHAT = 'https://eva-public.tail922380.ts.net/#theme=dark'

const readLink = (text) => {
  const m = /#(.*)$/.exec(text || '')
  const p = new URLSearchParams(m ? m[1] : '')
  const port = Number(p.get('port') || 8765)
  const k = p.get('k')
  return k && port > 0 && port < 65536 ? { port, k } : null
}

const Eva = () => {
  usePageTitle('EVA')
  const [conn, setConn] = useState(() => readLink(window.location.hash))

  useEffect(() => {
    const onHash = () => setConn(readLink(window.location.hash))
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  if (conn) {
    const src = `http://127.0.0.1:${conn.port}/#k=${encodeURIComponent(conn.k)}&theme=dark`
    return (
      <section className="eva-live">
        <div className="eva-live-bar container">
          <span className="eyebrow">EVA · running on this computer, port {conn.port} · if the browser asks about local network access, choose Allow</span>
          <a className="text-link eva-open" href={src} target="_blank" rel="noreferrer">Open in its own tab <ArrowUpRight size={16} /></a>
        </div>
        <iframe className="eva-frame" title="EVA chat" src={src} allow="clipboard-write; local-network-access" />
      </section>
    )
  }

  return (
    <section className="eva-live">
      <iframe className="eva-frame eva-chat" title="EVA chat" src={PUBLIC_CHAT} allow="clipboard-write" />
    </section>
  )
}

export default Eva
