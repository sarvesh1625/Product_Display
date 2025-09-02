import React from 'react'
import './App.css'
import Langingpage from './stores/pages/Langingpage.jsx'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Mobilesingle from './singles/Mobilesingle.jsx';
import Mobiles from './stores/components/Mobiles.jsx';
import Menpags from './stores/components/Menpage.jsx';
import Cart from './stores/components/Usercart.jsx';
import 'bootstrap/dist/css/bootstrap.min.css';


function App() {
  return (
    <div>
      <Router>
        <Routes>
          <Route path="/" element={<Langingpage />} />
          <Route path="/mobiles" element={<Mobiles />} />
<Route path="/mobiles/:id" element={<Mobilesingle />} />
<Route path="/men/:id" element={<Menpags/>} />
<Route path="/cart" element={<Cart/>} />



        </Routes>
      </Router>
    </div>
  );
}

export default App


