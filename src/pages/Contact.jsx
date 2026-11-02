import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { ArrowUpRight, ArrowRight, Check, Mail } from 'lucide-react'
import { Link } from 'react-router-dom'
import usePageTitle from '../hooks/usePageTitle'
import { submitForm, CONTACT_EMAIL, hasFormEndpoint } from '../lib/submitForm'

const Contact = () => {
  usePageTitle('Discuss a Pilot')
  const [status, setStatus] = useState('idle')
  const { register, handleSubmit, formState: { errors, isSubmitting }, reset } = useForm()

  const onSubmit = async (data) => {
    setStatus('idle')
    try {
      const mode = await submitForm(data, { subject: `[EZRobot] Pilot inquiry from ${data.name}` })
      setStatus(mode)
      if (mode === 'sent') reset()
    } catch {
      setStatus('error')
    }
  }

  return (
    <section className="container contact-page">
      <Link to="/" className="back-link">Back to home <ArrowUpRight size={16} /></Link>
      <div className="contact-grid">
        <div className="contact-intro">
          <div className="eyebrow">DISCUSS A PILOT</div>
          <h1>One task.<br />A place to start.</h1>
          <p className="body-large">Tell us about the physical workflow you want to automate. We’ll scope the hardware setup, API integration and a focused pilot.</p>
          <div className="contact-detail"><Mail size={18} /><a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></div>
          <p className="quiet-note">Helpful context: the packages or objects involved, your existing robot setup, and the outcome you need.</p>
        </div>
        <div className="contact-form-wrap">
          {status === 'sent' ? (
            <div className="form-success" role="status"><Check size={32} /><h2>Thanks for reaching out.</h2><p>Your pilot inquiry has been sent.</p><button className="text-link" onClick={() => setStatus('idle')}>Send another inquiry <ArrowRight size={16} /></button></div>
          ) : (
            <form onSubmit={handleSubmit(onSubmit)} noValidate className="pilot-form">
              <div className="form-row">
                <div className="form-field"><label htmlFor="name">Name <span>*</span></label><input id="name" autoComplete="name" placeholder="Your name" aria-required="true" aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? 'name-error' : undefined} {...register('name', { required: 'Please enter your name.', validate: value => Boolean(value.trim()) || 'Please enter your name.' })} />{errors.name && <p id="name-error" className="field-error" role="alert">{errors.name.message}</p>}</div>
                <div className="form-field"><label htmlFor="email">Work email <span>*</span></label><input id="email" type="email" autoComplete="email" placeholder="you@company.com" aria-required="true" aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? 'email-error' : undefined} {...register('email', { required: 'Please enter your email.', pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Please enter a valid email address.' } })} />{errors.email && <p id="email-error" className="field-error" role="alert">{errors.email.message}</p>}</div>
              </div>
              <div className="form-field"><label htmlFor="company">Company</label><input id="company" autoComplete="organization" placeholder="Company or organization" {...register('company')} /></div>
              <div className="form-field"><label htmlFor="workflow">What workflow do you have in mind? <span>*</span></label><textarea id="workflow" rows={5} placeholder="Describe the task, environment and what you’d like to improve." aria-required="true" aria-invalid={Boolean(errors.workflow)} aria-describedby={errors.workflow ? 'workflow-error' : undefined} {...register('workflow', { required: 'Please describe your workflow.', validate: value => Boolean(value.trim()) || 'Please describe your workflow.' })} />{errors.workflow && <p id="workflow-error" className="field-error" role="alert">{errors.workflow.message}</p>}</div>
              <div className="form-field"><label htmlFor="hardware">Existing hardware <span className="optional">(optional)</span></label><input id="hardware" placeholder="Robot arm, cameras, or a new setup" {...register('hardware')} /></div>
              {!hasFormEndpoint && <p className="form-note">This opens a draft in your email app. Review it and press send to complete your inquiry.</p>}
              {status === 'mailto' && <p className="form-notice" role="status">An email draft was requested. If your email app did not open, email <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>. Your entries are still here.</p>}
              {status === 'error' && <p className="field-error" role="alert">We couldn’t send your inquiry. Please try again or email <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.</p>}
              <button className="button button-dark submit-button" type="submit" disabled={isSubmitting}>{isSubmitting ? 'Sending…' : hasFormEndpoint ? 'Send pilot inquiry' : 'Prepare pilot email'}<ArrowUpRight size={18} /></button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}

export default Contact
