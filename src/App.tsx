import React from 'react';
import {BrowserRouter, Routes, Route} from 'react-router-dom';

import Home from './pages/Home/Home';
import PerfilCampagne from './pages/Perfil-compagne';
import Deposit from './pages/deposit/Deposit';
import CryptoDeposit from './pages/deposit/Cripto-deposit';
import C2CDeposit from './pages/deposit/C2c-deposit';
import C2CClientAccount from './pages/deposit/C2C-clientes-account';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/campagne' element={<PerfilCampagne />} />
        <Route path='/deposit/' element={<Deposit />} />
        <Route path='/deposit/cryptos' element={<CryptoDeposit />} />
        <Route path='/deposit/c2c' element={<C2CDeposit />} />
        <Route path='/c2c/account' element={<C2CClientAccount />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;