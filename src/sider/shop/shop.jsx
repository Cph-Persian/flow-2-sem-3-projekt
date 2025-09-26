// Importerer React og useState hook til state management
import React from 'react';
import { useState } from 'react';


// Importerer Product komponenten som vi bruger til at vise hvert produkt
import {Product} from './product.jsx';

// Importerer CSS styling for shop komponenten
import './shop.css';

// Importerer produktbilleder fra img mappen
// Disse billeder bruges i produktdata arrayet
import produkt1 from './../../img/moncler.jpg';
import produkt2 from './../../img/dame.webp';
import produkt3 from './../../img/fendi.webp';



// Shop komponenten - hovedside med alle produkter
// Modtager setKurvProducts og kurvProducts som props fra App komponenten
export const Shop = ({setKurvProducts, kurvProducts}) => {

    // Array med alle produkter i shoppen
    // Hvert produkt er et objekt med id, brand, model, størrelse, pris, farve, beskrivelse og billede
    const myproducts = [
        {
            id: 1,
            brand: "Moncler", 
            model: "Herre",
            størrelse: "Medium",
            pris: 5000,
            farve: "Rød",
            beskrivelse: "Denne jakke er en eksklusiv jakke og der findes kun 1 på lager",
            img: produkt1,
        },
    
        {
            id: 2,
            brand: "Gucci", 
            model: "Kvinde Jakke",
            størrelse: "Small",
            pris: 2000,
            farve: "Hvid",
            beskrivelse: "Denne jakke er en eksklusiv jakke og der findes kun 1 på lager",
            img: produkt2,
        },
    
        {
            id: 3,
            brand: "Fendi", 
            model: "Herre T-shirt",
            størrelse: "Large",
            pris: 1000,
            farve: "Sort",
            beskrivelse: "Denne T-shirt er en eksklusiv jakke og der findes kun 1 på lager",
            img: produkt3,
        }
    ];

    // State variabel til at holde styr på produkter i shoppen
    // products: array med alle produkter der vises i shoppen
    // setProducts: funktion til at opdatere produktlisten (f.eks. når et produkt tilføjes til kurven)
    const [products, setProducts] = useState(myproducts);
    

    
    return( <div className="shop">

        {/* Butikkens titel */}
        <div className="shopTitle">
            <h1>GULDGRUPPENS BUTIK</h1>
        </div>

        {/* Container med alle produkter */}
        <div className="products">
            {/* map() funktionen går gennem alle produkter og opretter en Product komponent for hver */}
            {/* key={product.id}: React bruger dette til at identificere hver komponent unikt */}
            {/* data={product}: sender produktdata til Product komponenten */}
            {/* setProducts, products: sender funktioner og data til at håndtere produktlisten */}
            {/* setKurvProducts, kurvProducts: sender funktioner og data til at håndtere kurven */}
            {products.map((product) => (
                <Product key={product.id} data={product} setProducts={setProducts} products={products} setKurvProducts={setKurvProducts} kurvProducts={kurvProducts}/>
            ))}
        </div>
    </div>
    )
}