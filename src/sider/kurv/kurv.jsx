// Importerer React til at oprette komponenter
import React from 'react';

// Importerer CSS styling for kurv komponenten
import './kurv.css';

// Kurv komponenten - viser alle produkter der er tilføjet til kurven
// Modtager props fra App komponenten
export const Kurv = (props) => {

    // Funktion til at fjerne et produkt fra kurven
    // id: ID'et på produktet der skal fjernes
    function removeFromKurv (id) {

        // Tilføjer produktet til kurven (dette ser ud til at være en fejl i den originale kode)
        // Dette skulle nok være at fjerne produktet fra kurven i stedet
        props.setKurvProducts([...props.kurvProducts, props.data]);

        // Fjerner produktet fra shoppen ved at filtrere det ud
        // filter() returnerer et nyt array med alle produkter UNDTAGEN det med det givne id
        props.setProducts (props.products.filter (a => a.id !== id));
    }


    return (
    <div className="kurv">
        
        {/* Butikkens titel (samme som på shop siden) */}
        <div className="shopTitle">
            <h1>GULDGRUPPENS BUTIK</h1>
        </div>

        {/* Container med alle produkter i kurven */}
        <div className="products">

            {/* Tjekker om der er produkter i kurven og viser dem */}
            {(

                // map() funktionen går gennem alle produkter i kurven og viser dem
                props.kurvProducts.map((product) => (

                    // Container for hvert produkt i kurven
                    <div key={product.id}>

                        <img src={product.img} alt="img" />

                        <h2>{product.brand}</h2>

                        <p>{product.model}</p>

                        <p>{product.farve}</p>

                        <p>Størrelse: {product.størrelse}</p>

                        <p>Pris: {product.pris} DKK</p>

                        {/* Knap til at fjerne produktet fra kurven */}
                        {/* onClick={() => removeFromKurv(product.id)}: kalder removeFromKurv funktionen med produktets id */}
                        <button className="removeKurvBtn" onClick={() => removeFromKurv (product.id)}>
                            Fjern fra kurv
                        </button>

                    </div>
                ))
                
            )}

        </div>

    </div>
    );
  };