import React, {useState} from "react";
import { useNavigate, Link } from "react-router-dom";

function RegisterPage(){
    const [email, setEmail]=useState("");
    const [password, setPassword]=useState("");
    const [error, setError]=useState("");
    const navigate=useNavigate();

    const handleRegister=(e)=>{
        e.preventDefault();
        const users=JSON.parse(localStorage.getItem("users")) || [];

        if (users.find((u)=>u.email===email)) {
            setError("Cet email est déjà utilisé");
            return;
        }
        const newUser={email,password};
        localStorage.setItem("users", JSON.stringify([...users, newUser]));
        navigate("/login");
    };
    return(
        <div className="flex justify-center items-center h-screen">
            <form className="bg-white p-6 rounded shadow-md w-95 space-y-4" onSubmit={handleRegister}>
                <h2 className="text-2xl font-bold">Inscription</h2>
                {error && <p className="text-red-500">{error}</p>}
                <input type="email" placeholder="Email" value={email} onChange={(e)=>setEmail(e.target.value)} className="w-full p-2 border rounded" />
                <input type="password" placeholder="Mot de passe" value={password} onChange={(e)=>setPassword(e.target.value)} className="w-full p-2 border rounded" />
                <button type="submit" className="w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600">
                    Inscrire
                </button>
                <p className="text-sm text-center">Déjà un compte? <Link className="text-blue-500" to="/login">Connectez-vous</Link></p>
            </form>
        </div>
    )
}

export default RegisterPage;