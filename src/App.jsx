import React from 'react';
import './App.css';
import Home from './components/Home';
import Products from './components/Products';

import { HashRouter,Routes,Route } from 'react-router-dom';

function App() {


  return (
    <>
      
       <HashRouter> <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/Products" element={<Products/>}/>
        
        </Routes></HashRouter>
    </>
  );
}

export default App;
