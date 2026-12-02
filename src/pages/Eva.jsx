import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { ArrowUpRight, Check } from 'lucide-react'
import usePageTitle from '../hooks/usePageTitle'
import { CONTACT_EMAIL } from '../lib/submitForm'

// EVA sign-up: name, email and organization go to EZRobot's mailbox (FormSubmit) and to EVA's server (a copy we keep).
// The link the local `eva` prints (https://ezrobot.ai/eva#port=8765&k=...) still frames that local chat.
// The access key stays in the URL fragment: it is never sent to this site.
const EVA_SERVER = 'https://eva-public.tail922380.ts.net'
const MAIL_ENDPOINT = `https://formsubmit.co/ajax/${CONTACT_EMAIL}`

const readLink = (text) => {
  const m = /#(.*)$/.exec(text || '')
  const p = new URLSearchParams(m ? m[1] : '')
  const port = Number(p.get('port') || 8765)
  const k = p.get('k')
  return k && port > 0 && port < 65536 ? { port, k } : null
}

const signUp = async (data) => {
  const post = (url, body) => fetch(url, {
    method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(body),
  }).then((r) => { if (!r.ok) throw new Error(String(r.status)); return r })
  const results = await Promise.allSettled([
    post(MAIL_ENDPOINT, { ...data, _subject: `[EVA] Sign-up: ${data.name} (${data.org})`, _template: 'table', _captcha: 'false' }),
    post(`${EVA_SERVER}/api/register`, data),
  ])
  if (!results.some((r) => r.status === 'fulfilled')) throw new Error('sign-up failed')
}

const Eva = () => {
  usePageTitle('EVA')
  const [conn, setConn] = useState(() => readLink(window.location.hash))
  const [status, setStatus] = useState('idle')
  const { register, handleSubmit, formState: { errors, isSubmitting }, reset } = useForm()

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

  const onSubmit = async (data) => {
    setStatus('idle')
    try {
      await signUp({ name: data.name.trim(), email: data.email.trim(), org: data.org.trim() })
      setStatus('sent')
      reset()
    } catch {
      setStatus('error')
    }
  }

  return (
    <section className="container eva-page eva-signup">
      <div className="eyebrow">EVA · ROBOT AGENT</div>
      <h1>Get EVA for your robot.</h1>
      <p className="body-large eva-lead">
        EVA runs real robot arms from plain instructions: it sees through cameras, plans, and moves. Works with any arm,
        gripper or camera. Sign up and we will send you access.
      </p>
      <div className="contact-form-wrap eva-form-wrap">
        {status === 'sent' ? (
          <div className="form-success" role="status"><Check size={32} /><h2>Thanks for signing up.</h2><p>We will email you your access to EVA soon.</p></div>
        ) : (
          <form onSubmit={handleSubmit(onSubmit)} noValidate className="pilot-form">
            <div className="form-field"><label htmlFor="name">Name <span>*</span></label><input id="name" autoComplete="name" placeholder="Your name" aria-required="true" aria-invalid={Boolean(errors.name)} {...register('name', { required: 'Please enter your name.', validate: (v) => Boolean(v.trim()) || 'Please enter your name.' })} />{errors.name && <p className="field-error" role="alert">{errors.name.message}</p>}</div>
            <div className="form-field"><label htmlFor="email">Email <span>*</span></label><input id="email" type="email" autoComplete="email" placeholder="you@company.com" aria-required="true" aria-invalid={Boolean(errors.email)} {...register('email', { required: 'Please enter your email.', pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Please enter a valid email address.' } })} />{errors.email && <p className="field-error" role="alert">{errors.email.message}</p>}</div>
            <div className="form-field"><label htmlFor="org">Organization <span>*</span></label><input id="org" autoComplete="organization" placeholder="Company, university or lab" aria-required="true" aria-invalid={Boolean(errors.org)} {...register('org', { required: 'Please enter your organization.', validate: (v) => Boolean(v.trim()) || 'Please enter your organization.' })} />{errors.org && <p className="field-error" role="alert">{errors.org.message}</p>}</div>
            {status === 'error' && <p className="field-error" role="alert">We couldn’t send your sign-up. Please try again or email <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.</p>}
            <button className="button button-dark submit-button" type="submit" disabled={isSubmitting}>{isSubmitting ? 'Sending…' : 'Sign up'}<ArrowUpRight size={18} /></button>
          </form>
        )}
      </div>
    </section>
  )
}

export default Eva
