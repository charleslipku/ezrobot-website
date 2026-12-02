import { useEffect, useState } from 'react'
import { ArrowUpRight, ArrowDown, Copy, Check } from 'lucide-react'
import usePageTitle from '../hooks/usePageTitle'

// The page opens on a chat box: it frames EVA's website chat (talk only, it runs nothing). Below it: how to run EVA on
// the computer connected to the robot. The link `eva` prints (https://ezrobot.ai/eva#port=8765&k=...) frames that
// local chat instead.
// The access key stays in the URL fragment: it is never sent to this site.
const PUBLIC_CHAT = 'https://eva-public.tail922380.ts.net/#theme=dark'
const INSTALL = `# 1. Claude Code (EVA's brain); run \`claude\` once afterwards to sign in
curl -fsSL https://claude.ai/install.sh | bash
# 2. EVA
git clone https://github.com/ziyaow1010/EVA ~/EVA && cd ~/EVA
python3.10 -m venv .venv && . .venv/bin/activate
pip install "pyrealsense2==2.56.5.9235" -e ".[real]"`
const START = 'cd ~/EVA && . .venv/bin/activate && eva'

const CodeBlock = ({ text, label }) => {
  const [copied, setCopied] = useState(false)
  return (
    <div className="eva-code">
      <pre>{text}</pre>
      <button type="button" className="eva-copy" aria-label={label} onClick={() => {
        navigator.clipboard?.writeText(text).then(() => { setCopied(true); setTimeout(() => setCopied(false), 1500) })
      }}>{copied ? <Check size={16} /> : <Copy size={16} />}</button>
    </div>
  )
}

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
    <>
      <section className="eva-live">
        <iframe className="eva-frame eva-chat" title="EVA chat" src={PUBLIC_CHAT} allow="clipboard-write" />
        <button type="button" className="eva-setup-link" onClick={() => document.getElementById('eva-setup')?.scrollIntoView({ behavior: 'smooth' })}>
          Run EVA on your own robot: how to set it up <ArrowDown size={16} />
        </button>
      </section>

      <section id="eva-setup" className="container eva-page">
        <div className="eyebrow">RUN EVA ON YOUR ROBOT</div>
        <h2 className="eva-h2 eva-h2-first">EVA runs on the computer connected to your robot</h2>
        <p className="quiet-note">
          There it can check your cameras and arm, calibrate and do tasks you describe in plain words.
          Any arm, gripper or camera: EVA reads the maker's SDK and documentation and sets it up itself. Most proven so
          far on UFACTORY xArm / 850 with Intel RealSense D435 cameras.
        </p>

        <h2 className="eva-h2">1 · Install once (Linux, Python 3.10)</h2>
        <CodeBlock text={INSTALL} label="Copy install commands" />

        <h2 className="eva-h2">2 · Start EVA</h2>
        <p className="quiet-note">Open a terminal and run:</p>
        <CodeBlock text={START} label="Copy start command" />
        <p className="quiet-note">
          EVA's chat opens in your browser. Tell it what to do, e.g. “check my cameras and arm”.
        </p>

        <h2 className="eva-h2">Safety</h2>
        <p className="quiet-note">
          Before every arm motion EVA waits for you to press “Allow motion”, and “Stop” halts the arm. Keep the robot's
          hardware emergency stop within reach and the workspace clear.
        </p>
      </section>
    </>
  )
}

export default Eva
