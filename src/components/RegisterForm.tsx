import { useState } from 'react'
import {register} from '../services/authservice';

function RegisterForm() {
    const [name, SetName] = useState("");
    const [email, SetEmail] = useState("");
    const [password, SetPassword] = useState("");

    const handleRegister = async () => {
        await register({name, email, password});
        alert ("Usuario registrado con exito");
    }
  return (
    <div className="bg-gray-100 p-4 rounded-lg shadow-md">
        <h2>Registrate :D</h2>
        <input placeholder="Nombre" value={name} onChange={(e) => SetName(e.target.value)}/>
        <input placeholder="Email" value={email} onChange={(e) => SetEmail(e.target.value)}/>
        <input placeholder="Password" value={password} onChange={(e) => SetPassword(e.target.value)}/>
        <button onClick={handleRegister}>Registrar</button>
    </div>
  )
}

export default RegisterForm