// Importerer React og useState hook til state management
import React from 'react';
import { useState } from 'react';

// Importerer HeartPlus ikon fra lucide-react biblioteket til like-knappen
import { HeartPlus } from 'lucide-react';

// Product komponenten - viser et enkelt produkt med alle dets detaljer
// Modtager props fra Shop komponenten
export const Product = (props) => {
    // Destructuring af props.data - udtrækker alle produktoplysninger
    // Dette gør koden mere læsbar end at skrive props.data.id, props.data.brand osv.
    const {id,brand,model,størrelse,pris,farve,beskrivelse,img} = props.data;

    // State til at holde styr på antallet af likes på produktet
    // count: antal likes, setCount: funktion til at opdatere antallet
    const [count, setCount] = useState(0);

    // Funktion der kaldes når brugeren klikker på like-knappen
    // Øger antallet af likes med 1
    function handleClick() {
    setCount(count + 1);
    }
    
    // Funktion til at tilføje produkter til kurv og fjerne dem fra shoppen
    function addToKurv () {

        // Tilføjer produktet til kurven ved at oprette et nyt array
        // ...props.kurvProducts: spreder alle eksisterende produkter i kurven
        // props.data: tilføjer det nye produkt til slutningen af arrayet
        props.setKurvProducts([...props.kurvProducts, props.data]);

        // Fjerner produktet fra shoppen ved at filtrere det ud
        // filter() returnerer et nyt array med alle produkter UNDTAGEN det med det givne id
        props.setProducts (props.products.filter (a => a.id !== props.data.id));
    }


    return( <div className="product">

        <img src={img} alt="" />

        {/* Container med alle produktdetaljer */}
        <div className="beskrivelse">
        <p>{id}</p>

        <h3>{brand}</h3>

        <h4>{model}</h4>

        <h5>{størrelse}</h5>

        <h5>{farve}</h5>

        <h5>{pris} DKK / Kr</h5>
        
        <p>{beskrivelse}</p>

        </div>

        {/* Knap til at tilføje produktet til kurven */}
        {/* onClick={addToKurv}: kalder addToKurv funktionen når knappen klikkes */}
        <button className="addToKurvBtn" onClick={addToKurv} >
            Læg i kurv
        </button>
        
        {/* Like knap med ikon og antal likes */}
        {/* onClick={handleClick}: kalder handleClick funktionen når knappen klikkes */}
        <button className="likeBtn" onClick={handleClick}>
        
        <HeartPlus /> {count}
        
        </button>

    </div>
    )
}

