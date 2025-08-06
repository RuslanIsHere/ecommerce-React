import React, {useEffect, useState} from "react";
import { useParams } from "react-router-dom";
import { fetchProductById } from "../api/products";
import { useNavigate } from "react-router-dom";

function ProductPage(){
    const [product, setProduct]=useState(null);
    const {id}=useParams(); //Récupere id du produit
    const [error, setError]=useState(null);
    const navigate=useNavigate();
    useEffect(()=>{
        async function loadProduct(){
            try {
                setError(null); 
                const data=await fetchProductById(id);
                if (!data) {
                    throw new Error();
                };
                setProduct(data);
                console.log(product);
            } catch (err) {
                setError(err);
                navigate("/");
            }
        }
        loadProduct();
    }, [id]);
    if (!product && !error) {
        return(
            <div className="flex justify-center items-center h-screen">
                <p>Chargement du produit</p>
            </div>
        )
    }
    return(
        <div className="container mx-auto p-6">
            <div className="bg-white rounded-lg shadow-md p-6 grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/*Colonne de l'image*/}
                <div className="flex justify-center items-center">
                    <img src={product.image} alt={product.title} className="max-w-full max-h-50 object-contain rounded"/>
                </div>
                {/* Colonne des details */}
                <div className="flex flex-col">
                    <div>
                        <h1 className="text-3xl font-bold mb-4">{product.title}</h1>
                        <p className="text-sm text-gray-500 mb-2">Catégorie : {product.category}</p>    
                        <div className="flex items-center mb-4">
                            <p className="text-yellow-500 mr-2">{Array.from({length: Math.round(product.rating ?.rate || 0)},(_,)=>"⭐" )}</p>
                            <span className="text-sm text-gray-500">({product.rating ?.count || 0} avis)</span>
                        </div>
                    </div>
                    <p className="text-gray-700 text-lg mb-6">{product.description}</p>
                    <div className="mt-4">
                        <p className="text-2xl font-bold mb-4">{product.price} €</p>
                        <button className="w-full bg-blue-400 text-white py-2 px-4 rounded hover:bg-blue-600 transition">Ajouter au panier</button>
                    </div>
                </div>
            </div>
            
        </div>
    )
}

export default ProductPage;