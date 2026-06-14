import {useState} from 'react';
import {login} from '../services/authservice';

type Props = {
    setUsuarioId: (id:number) => void;
}

function LoginForm({setUsuarioId}: Props) {
    const [name, SetName] = useState("");
    const [password, SetPassword] = useState("");

    const handleLogin = async () => {
        await login({name, password})

        const response = await login({
            name,
            password
        })

        setUsuarioId(response.usuario.id);

        alert("Login exitoso");
        
    }
  return (
    <div className="bg-slate-700 p-6 rounded-lg mb-10">
            <h2>Log in</h2>
            <input placeholder="name" value={name} onChange={(e) => SetName(e.target.value)}/>
            <input type="password" placeholder="password" value={password} onChange={(e) => SetPassword(e.target.value)} />

            <button onClick={handleLogin}>Login</button>
        </div>
  )
}

export default LoginForm