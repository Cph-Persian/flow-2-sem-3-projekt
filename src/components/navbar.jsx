// Importerer React til at oprette komponenter
import React from "react";

// Importerer Link komponenten fra react-router-dom til navigation
import { Link } from "react-router-dom";

// Importerer ShoppingCart ikon fra phosphor-react biblioteket
import { ShoppingCart } from "phosphor-react";

// Navbar komponenten - navigation mellem sider
// Modtager props fra App komponenten
export const Navbar = (props) => {
   


    return <div className="navbar">

        {/* Container med alle navigationslinks */}
        <div className="links">

            {/* Link til shop siden (hovedside) */}
            <Link to="/"> Shop </Link>

            {/* Link til kurv siden med shopping cart ikon */}
            <Link to="/kurv"> 
                {/* Shopping cart ikon med størrelse 32px */}
                <ShoppingCart size={32} /> 

                {/* Viser antallet af produkter i kurven */}
                {/* Her bruger vi "&&" operator: "Hvis venstre side er sand, så vis højre side" */}
                {/* Hvis venstre side er falsk, sker der ingenting (intet renderes) */}
                {/* props.kurvProducts.length > 0: tjekker om der er produkter i kurven */}
                {/* props.kurvProducts.length: viser antallet af produkter */}
                {props.kurvProducts.length > 0 && props.kurvProducts.length}

            </Link>
            
        </div>
        
        </div>
}