// Import Supabase client
import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js/+esm'

// Supabase info (replace with your own keys)
const supabaseUrl = 'https://pwhfhfIvuczydhysjnfn.supabase.co'
const supabaseKey = 'YOUR_ANON_PUBLIC_KEY' // replace with your anon public key
const supabase = createClient(supabaseUrl, supabaseKey)

// Google Sign In
const googleBtn = document.querySelector('.google-btn')
googleBtn.addEventListener('click', async () => {
  const { error } = await supabase.auth.signInWithOAuth({
    provider: 'google',
    options: {
      redirectTo: 'http://localhost:5500' // or your live server URL
    }
  })
  if (error) alert('Error: ' + error.message)
})

// Email + Password Sign Up
const emailBtn = document.querySelector('.email-btn')
emailBtn.addEventListener('click', async () => {
  const email = prompt('Enter your email:')
  const password = prompt('Enter your password:')

  if (!email || !password) return alert('Email & password required.')

  const { data, error } = await supabase.auth.signUp({ email, password })
  if (error) {
    alert('Error: ' + error.message)
  } else {
    alert('Check your email to confirm your account!')
  }
})
