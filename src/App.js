import logo from './logo.svg';
import './App.css';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import ProductPage from './pages/ProductPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import {BrowserRouter as Router, Routes, Route, Navigate} from "react-router-dom"
import PrivateRoute from './components/PrivateRoute';

// BrowserRouter: configurer le routage pour une appli React
// Routes: définir toutes les toutes de l'application
// ROute: represente une tute spécifique

function App() {
    return (
        <Router>
            <div className="flex flex-col min-h-screen">
                <Header/>
                <main className="flex-grow bg-gray-100">
                    <Routes>
                        <Route path="/" element={<PrivateRoute>
                            <HomePage />
                        </PrivateRoute>} />
                        <Route path="/" element={<HomePage />}/>
                        <Route path="/product/:id" element={<PrivateRoute><ProductPage/></PrivateRoute>}/>
                        <Route path="*" element={<Navigate to="/" />} />
                        <Route path="/login" element={<LoginPage/>} />
                        <Route path="/register" element={<RegisterPage/>} />
                    </Routes>
                </main>
                <Footer/>
            </div>    
        </Router>
        
    );
}

export default App;
