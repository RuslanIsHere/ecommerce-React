import React, {useState} from "react";
import { useNavigate, Link } from "react-router-dom";

function LoginPage(){
    const [email, setEmail]=useState("");
    const [password, setPassword]=useState("");
    const [error, setError]=useState("");
    const navigate=useNavigate();

    const handleLogin=(e)=>{
        e.preventDefault();
        // Récupérer depuis le localStorage
        const users=JSON.parse(localStorage.getItem("users")) || [];
        const user=users.find((u)=>u.email===email && u.password===password);
        if (user) {
            // Connexion réussie
            localStorage.setItem("currentUser", JSON.stringify(user));
            navigate("/");
        } else {
            setError("Email ou mot de passe incorrect");
        }
    }
    return(
        <div className="flex justify-center items-center h-screen">
            <form className="bg-white p-6 rounded shadow-md w-95 space-y-4" onSubmit={handleLogin}>
                <h2 className="text-2xl font-bold">Connexion</h2>
                {error && <p className="text-red-500">{error}</p>}
                <input type="email" placeholder="Email" value={email} onChange={(e)=>setEmail(e.target.value)} className="w-full p-2 border rounded" />
                <input type="password" placeholder="Mot de passe" value={password} onChange={(e)=>setPassword(e.target.value)} className="w-full p-2 border rounded" />
                <button type="submit" className="w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600">
                    Se connecter
                </button>
                <p className="text-sm text-center">Pas de compte ? <Link className="text-blue-500" to="/register" >Inscrivez-vous</Link></p>
            </form>
        </div>
    )
}

export default LoginPage;