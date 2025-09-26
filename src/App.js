// Importerer CSS styling for navbar komponenten
import './components/navbar.css';

// Importerer React Router komponenter til navigation mellem sider
// BrowserRouter: Giver mulighed for at bruge routing i hele applikationen
// Routes: Container for alle ruter
// Route: Definerer en specifik rute og hvilken komponent der skal vises
import {BrowserRouter as Router, Routes, Route} from 'react-router-dom'

// Importerer vores egne komponenter
import {Navbar} from './components/navbar';
import {Shop} from './sider/shop/shop';
import {Kurv} from './sider/kurv/kurv';

// Importerer useState hook fra React til state management
import { useState } from 'react';

// Hovedkomponenten i vores applikation
function App() {

    // State variabel til at holde styr på produkter i kurven
    // kurvProducts: Array med alle produkter der er tilføjet til kurven
    // setKurvProducts: Funktion til at opdatere kurv-produkterne
    const [kurvProducts, setKurvProducts] = useState([]);

    // State variabel til at holde styr på produkter i shoppen
    // Dette bruges til at fjerne produkter fra shoppen når de tilføjes til kurven
    const [products, setProducts] = useState([]);
    
    // Henter det første produkt fra products arrayet (bruges i kurv komponenten)
    const product = products[0];


  return (
    <div className="App">
      {/* Router komponenten gør det muligt at navigere mellem forskellige sider */}
      <Router> 
          {/* Navbar komponenten vises på alle sider */}
          {/* Vi sender kurvProducts som prop, så navbar kan vise antallet af produkter i kurven */}
        <Navbar kurvProducts={kurvProducts}/>

        {/* Routes container definerer alle de forskellige sider i vores app */}
        <Routes>

          {/* Hovedside (/) - viser Shop komponenten */}
          {/* Vi sender setKurvProducts og kurvProducts som props til Shop komponenten */}
          <Route path="/" element={<Shop setKurvProducts={setKurvProducts} kurvProducts={kurvProducts} />}/>

          {/* Kurv side (/kurv) - viser Kurv komponenten */}
          {/* Vi sender alle nødvendige props til Kurv komponenten for at håndtere produkter */}
          <Route path="/kurv" element={<Kurv  setKurvProducts={setKurvProducts} kurvProducts={kurvProducts} data={product} setProducts={setProducts} products={products} />}/>

        </Routes>

      </Router> 

    </div>
  );
}

export default App;
