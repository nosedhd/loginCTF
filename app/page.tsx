'use client'
import { useState } from 'react'

const users = [
  { username: "admin", password: "admin123" },
  { username: "alice", password: "wonderland" },
  { username: "bob", password: "builder" }
]

export default function Login() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')
  const [color, setColor] = useState('')

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const isValidUser = users.some(
      user => user.username === username && user.password === password
    )
    if (isValidUser) {
      setMessage('✅ Login correcto')
      setColor('green')
    } else {
      setMessage('❌ Usuario o contraseña incorrectos')
      setColor('red')
    }
  }

  return (
    <div style={{ maxWidth: '360px', margin: '40px auto', padding: '0 12px', fontFamily: 'Arial, sans-serif' }}>
      <h1>Login</h1>
      <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '10px' }}>
        <label htmlFor="username">Usuario</label>
        <input
          id="username"
          name="username"
          type="text"
          required
          value={username}
          onChange={e => setUsername(e.target.value)}
          style={{ padding: '8px' }}
        />
        <label htmlFor="password">Contraseña</label>
        <input
          id="password"
          name="password"
          type="password"
          required
          value={password}
          onChange={e => setPassword(e.target.value)}
          style={{ padding: '8px' }}
        />
        <button type="submit" style={{ padding: '8px' }}>Entrar</button>
      </form>
      <p role="status" aria-live="polite" style={{ marginTop: '12px', fontWeight: 'bold', color }}>
        {message}
      </p>
    </div>
  )
}
