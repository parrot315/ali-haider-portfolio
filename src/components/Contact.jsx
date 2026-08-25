import { useState } from 'react'
import { Send, Loader2, CheckCircle2, AlertCircle } from 'lucide-react'

const initialValues = {
  name: '',
  email: '',
  subject: '',
  message: '',
}

function validate(values) {
  const errors = {}

  if (!values.name.trim()) {
    errors.name = 'Name is required.'
  }

  if (!values.email.trim()) {
    errors.email = 'Email is required.'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = 'Enter a valid email address.'
  }

  if (!values.subject.trim()) {
    errors.subject = 'Subject is required.'
  }

  if (!values.message.trim()) {
    errors.message = 'Message is required.'
  } else if (values.message.trim().length < 10) {
    errors.message = 'Message should be at least 10 characters.'
  }

  return errors
}

export default function Contact() {
  const [values, setValues] = useState(initialValues)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle')
  const [statusMessage, setStatusMessage] = useState('')

  const handleChange = (e) => {
    const { name, value } = e.target

    setValues((prev) => ({
      ...prev,
      [name]: value,
    }))

    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: undefined,
      }))
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    const validationErrors = validate(values)

    setErrors(validationErrors)

    if (Object.keys(validationErrors).length > 0) {
      setStatus('idle')
      return
    }

    setStatus('loading')
    setStatusMessage('')

    try {
      const response = await fetch(
        'https://formspree.io/f/xoeaonon',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify(values),
        }
      )

      const data = await response.json()

      if (response.ok) {
        setStatus('success')
        setStatusMessage(
          "Message sent — I'll get back to you soon."
        )
        setValues(initialValues)
      } else {
        throw new Error(
          data?.errors?.[0]?.message ||
            'Failed to send your message.'
        )
      }
    } catch (err) {
      setStatus('error')
      setStatusMessage(
        err.message ||
          'Something went wrong. Please try again.'
      )
    }
  }

  const fieldClass = (field) =>
    `w-full rounded-xl border bg-white/[0.03] px-4 py-3 text-sm text-ink placeholder:text-ink-faint backdrop-blur-xl transition-colors focus:outline-none focus:ring-2 focus:ring-signal-cyan/40 ${
      errors[field]
        ? 'border-danger/50'
        : 'border-line focus:border-signal-cyan/40'
    }`

  return (
    <div className="glass-card gradient-border p-6 sm:p-8">
      <form
        noValidate
        onSubmit={handleSubmit}
        className="space-y-5"
      >
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="name"
              className="mb-1.5 block text-xs font-medium text-ink-muted"
            >
              Name
            </label>

            <input
              id="name"
              name="name"
              type="text"
              autoComplete="name"
              value={values.name}
              onChange={handleChange}
              placeholder="Your full name"
              className={fieldClass('name')}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={
                errors.name ? 'name-error' : undefined
              }
            />

            {errors.name && (
              <p
                id="name-error"
                className="mt-1.5 text-xs text-danger"
              >
                {errors.name}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="email"
              className="mb-1.5 block text-xs font-medium text-ink-muted"
            >
              Email
            </label>

            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              value={values.email}
              onChange={handleChange}
              placeholder="you@example.com"
              className={fieldClass('email')}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={
                errors.email ? 'email-error' : undefined
              }
            />

            {errors.email && (
              <p
                id="email-error"
                className="mt-1.5 text-xs text-danger"
              >
                {errors.email}
              </p>
            )}
          </div>
        </div>

        <div>
          <label
            htmlFor="subject"
            className="mb-1.5 block text-xs font-medium text-ink-muted"
          >
            Subject
          </label>

          <input
            id="subject"
            name="subject"
            type="text"
            value={values.subject}
            onChange={handleChange}
            placeholder="What's this about?"
            className={fieldClass('subject')}
            aria-invalid={Boolean(errors.subject)}
            aria-describedby={
              errors.subject ? 'subject-error' : undefined
            }
          />

          {errors.subject && (
            <p
              id="subject-error"
              className="mt-1.5 text-xs text-danger"
            >
              {errors.subject}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="message"
            className="mb-1.5 block text-xs font-medium text-ink-muted"
          >
            Message
          </label>

          <textarea
            id="message"
            name="message"
            rows={5}
            value={values.message}
            onChange={handleChange}
            placeholder="Tell me a bit about the role or project..."
            className={`${fieldClass('message')} resize-none`}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={
              errors.message ? 'message-error' : undefined
            }
          />

          {errors.message && (
            <p
              id="message-error"
              className="mt-1.5 text-xs text-danger"
            >
              {errors.message}
            </p>
          )}
        </div>

        <button
          type="submit"
          disabled={status === 'loading'}
          className="btn-primary w-full disabled:cursor-not-allowed disabled:opacity-70"
        >
          {status === 'loading' ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Sending...
            </>
          ) : (
            <>
              <Send className="h-4 w-4" />
              Send Message
            </>
          )}
        </button>

        <div role="status" aria-live="polite">
          {status === 'success' && (
            <div className="flex items-center gap-2 rounded-xl border border-ok/30 bg-ok/10 px-4 py-3 text-sm text-ok animate-fade-up">
              <CheckCircle2 className="h-4 w-4 flex-shrink-0" />
              {statusMessage}
            </div>
          )}

          {status === 'error' && (
            <div className="flex items-center gap-2 rounded-xl border border-danger/30 bg-danger/10 px-4 py-3 text-sm text-danger animate-fade-up">
              <AlertCircle className="h-4 w-4 flex-shrink-0" />
              {statusMessage}
            </div>
          )}
        </div>
      </form>
    </div>
  )
}