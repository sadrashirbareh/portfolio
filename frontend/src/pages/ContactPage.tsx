import { useState } from "react";
import FormField from "../components/molecules/FormField";
import Heading from "../components/atoms/Heading";
import type { SubmitEvent } from "react"

export default function ContactPage(){
    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [message, setMessage] = useState('')
    const [errors, setErrors] = useState<{ name?: string; email?: string; message?: string }>({})
    const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
     async function handleSubmit(e: SubmitEvent) {
      e.preventDefault()
      const newErrors: typeof errors = {}

      if (!name.trim()) newErrors.name = 'Please enter your name.'
      if (!email.trim()) newErrors.email = 'Please enter your email.'
      else if (!emailPattern.test(email)) newErrors.email = 'Please enter a valid email, like name@example.com.'
      if (!message.trim()) newErrors.message = 'Please write a message'
      // your checks for email and message go here

      setErrors(newErrors)

      if (Object.keys(newErrors).length > 0) return

      setStatus('sending')

      try {
        const response = await fetch('https://formspree.io/f/xwlbzkwl', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ name, email, message }),
        })

        if (!response.ok) throw new Error('Request failed')

        setStatus('success')
        setEmail('')
        setMessage('')
        setName('')
      } catch {
        setStatus('error')
      } 
        

    }
    return(
      <div className="flex-1 w-full max-w-md mx-auto p-6 flex flex-col justify-center gap-6">
          <Heading>Contact me</Heading>
          <form noValidate className="flex flex-col gap-4" onSubmit={handleSubmit}>
            <FormField  label="Name:" id="name" value={name} onChange={setName} error={errors.name} ></FormField>
            <FormField type="email" label="Email" id="email" value={email} onChange={setEmail} error={errors.email}></FormField>
            <div className="flex flex-col gap-1">
              <label htmlFor="message"  >Your request</label>
              <textarea
                rows={5}
                id="message"
                className=" rounded border border-slate-700 bg-slate-800 p-2" 
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              ></textarea>
              {errors.message && <p className="text-sm text-red-400">{errors.message}</p>}                        
            </div>
            <button 
              type="submit" 
              disabled={status === 'sending'} 
              className="rounded bg-blue-600 p-2 text-white hover:bg-blue-500">
                {status === 'sending' ? 'Sending...' : 'Send'}
            </button>
            {status === 'success' && (
              <p className="text-sm text-green-400">Thanks! Your message was sent.</p>
            )}
            {status === 'error' && (
              <p className="text-sm text-red-400">Something went wrong. Please try again.</p>
            )}
          </form>
          
        
        

      </div>
    )
}


