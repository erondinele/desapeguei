// src/App.jsx

import { BrowserRouter, Routes, Route } from "react-router-dom";
import HomePage from "./pages/HomePage";
import Header from "./components/Header"; // 1. Importamos o Header

function App() {
  return (
    <BrowserRouter>
      <Header /> {/* 2. Adicionamos ele aqui */}
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}

export default App;
