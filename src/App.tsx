import './App.css'
import { useState } from 'react'
import LoginForm from './components/LoginForm'
import RegisterForm from './components/RegisterForm'

function App() {
  const [usuarioId, setUsuarioId] = useState<number | null>(null);
  return (
    <>
      <RegisterForm/>
      <LoginForm setUsuarioId={setUsuarioId}/>
      {usuarioId && (
        <p>
          Usuario ID: {usuarioId}
        </p>
      )}
    </>
  )
}

export default App
