import React, {useEffect, useState} from "react";
import { fetchProducts } from "../api/products";
import ProductList from "../components/ProductList";

function HomePage() {
    // Initialisation de l'état : on crée une boite vide stocker produits
    const [products, setProducts]=useState([]);
    console.log("Initialisation : products =", products)

    // UseEffect : une fois le composant affiché --> cherche les produits
    // Et on les met dans la boite
    useEffect(()=>{
        console.log("useEffect appelé : le composant est monté");
        async function loadProducts() {
            const data=await fetchProducts();
            setProducts(data);
            console.log("Mise à jour de l'état");
        }
        loadProducts();
    }, []);

    return (
        <div className="container mx-auto p-6">
            <h1 className="text-2xl font-bold mb-4">Bienvenue dans notre boutique</h1>
            <ProductList products={products} />
        </div>
    );
}

export default HomePage;