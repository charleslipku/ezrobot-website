import { useEffect, useState } from 'react'
import { ArrowUpRight, Copy, Check } from 'lucide-react'
import usePageTitle from '../hooks/usePageTitle'

// Anyone can talk to EVA here at once: the page frames EVA's website chat (talk only, it runs nothing). To control a
// robot, EVA runs on the visitor's own computer; once the visitor opens the link `eva` prints
// (https://ezrobot.ai/eva#port=8765&k=...), the page frames that local chat window instead.
// The access key stays in the URL fragment: it is never sent to this site.
const PUBLIC_CHAT = 'https://eva-public.tail922380.ts.net/#theme=dark'
const REPO = 'https://github.com/ziyaow1010/EVA'
const INSTALL = `# Claude Code; run \`claude\` once afterwards to sign in
curl -fsSL https://claude.ai/install.sh | bash
git clone ${REPO} && cd EVA
python3.10 -m venv .venv && . .venv/bin/activate
pip install "pyrealsense2==2.56.5.9235" -e ".[real]"
eva`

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
  const [pasted, setPasted] = useState('')
  const [copied, setCopied] = useState(false)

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

  const connect = (e) => {
    e.preventDefault()
    const c = readLink(pasted)
    if (c) window.location.hash = `port=${c.port}&k=${encodeURIComponent(c.k)}`
  }

  return (
    <section className="container eva-page">
      <div className="eyebrow">EVA · ROBOT AGENT</div>
      <h1>Talk to your robot.</h1>
      <p className="body-large eva-lead">
        EVA sets up your cameras and arm, checks the calibration and runs manipulation tasks from plain instructions,
        in a chat. It runs on the computer connected to your robot and uses your own Claude account.
        Supported today: UFACTORY xArm / 850 with the xArm Gripper and Intel RealSense D435 cameras.
      </p>

      <h2 className="eva-h2">Ask EVA</h2>
      <p className="quiet-note">
        Ask what EVA can do, whether your robot is supported, or how to set it up. This chat only talks: it cannot
        see or run anything on your computer.
      </p>
      <iframe className="eva-frame eva-chat" title="EVA chat" src={PUBLIC_CHAT} allow="clipboard-write" />

      <h2 className="eva-h2">1 · Install and start (Linux, Python 3.10+)</h2>
      <div className="eva-code">
        <pre>{INSTALL}</pre>
        <button type="button" className="eva-copy" onClick={() => {
          navigator.clipboard?.writeText(INSTALL).then(() => { setCopied(true); setTimeout(() => setCopied(false), 1500) })
        }} aria-label="Copy commands">{copied ? <Check size={16} /> : <Copy size={16} />}</button>
      </div>

      <h2 className="eva-h2">2 · Open the chat</h2>
      <p className="quiet-note">
        <code>eva</code> opens the chat in your browser and prints a link to this page. Or paste that link here:
      </p>
      <form className="eva-connect" onSubmit={connect}>
        <input value={pasted} onChange={(e) => setPasted(e.target.value)} placeholder="https://ezrobot.ai/eva#port=8765&k=…" aria-label="Link printed by eva" />
        <button type="submit" className="button eva-go" disabled={!readLink(pasted)}>Connect <ArrowUpRight size={18} /></button>
      </form>

      <h2 className="eva-h2">Safety</h2>
      <p className="quiet-note">
        The assistant can run commands on your computer. Every command that moves the arm waits for you to press
        “Allow motion”, and “Stop” halts the arm. Keep the robot's hardware emergency stop within reach and the workspace clear.
      </p>
    </section>
  )
}

export default Eva
