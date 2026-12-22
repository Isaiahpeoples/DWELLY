import { useState } from 'react'
import { SectionTitle } from '../components'

const FORM_ENDPOINT = 'https://formspree.io/f/xkgweolk'

const Contact = () => {
  const [message, setMessage] = useState('')
  const [sending, setSending] = useState(false)

  const handleSubmit = async (event) => {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    setSending(true)
    setMessage('Sending...')

    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        body: data,
        headers: { Accept: 'application/json' },
      })
      if (!response.ok) throw new Error('Form was not accepted')
      form.reset()
      setMessage('Thanks. DWELLY has your note.')
    } catch (error) {
      const saved = JSON.parse(localStorage.getItem('dwelly-inquiries') || '[]')
      saved.push({
        ...Object.fromEntries(data.entries()),
        savedAt: new Date().toISOString(),
      })
      localStorage.setItem('dwelly-inquiries', JSON.stringify(saved))
      setMessage(
        'The form service did not accept the note, so it was saved in this browser.'
      )
    } finally {
      setSending(false)
    }
  }

  return (
    <>
      <SectionTitle text="Contact" />
      <p className="mt-6 text-lg leading-8 max-w-2xl">
        Ask about a piece, a delivery, or an order.
      </p>
      <div className="mt-8">
        <form
          className="max-w-xl card bg-base-100 shadow-lg p-6 flex flex-col gap-y-4"
          onSubmit={handleSubmit}
        >
          <label className="form-control">
            <span className="label-text font-bold capitalize">Name</span>
            <input
              className="input input-bordered"
              name="name"
              required
              autoComplete="name"
            />
          </label>
          <label className="form-control">
            <span className="label-text font-bold capitalize">Email</span>
            <input
              className="input input-bordered"
              type="email"
              name="email"
              required
              autoComplete="email"
            />
          </label>
          <label className="form-control">
            <span className="label-text font-bold capitalize">Topic</span>
            <select className="select select-bordered" name="topic" defaultValue="General question">
              <option>General question</option>
              <option>Choosing furniture</option>
              <option>Delivery help</option>
              <option>Order help</option>
            </select>
          </label>
          <label className="form-control">
            <span className="label-text font-bold capitalize">Message</span>
            <textarea
              className="textarea textarea-bordered"
              name="message"
              rows="5"
              required
            />
          </label>
          <button className="btn btn-primary font-bold" type="submit" disabled={sending}>
            Send message
          </button>
          <p className="min-h-6" role="status">
            {message}
          </p>
        </form>
      </div>
    </>
  )
}

export default Contact
