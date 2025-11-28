import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Cart from './pages/Cart';
import Auth from './pages/Auth';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        
        {/* Rota da Home */}
        <Route path="/" element={
          <>
            <Navbar />
            <Cart /> 
          </>
        } />

        {/* Rota de Login */}
        <Route path="/login" element={<Auth />} />

        {/* NOVA Rota de Registro */}
        <Route path="/register" element={<Auth />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;