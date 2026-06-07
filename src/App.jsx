import React from "react";
import "./App.css";

function ItemComponent({ name, price }) {
  return (
    <div className="baju-card">
      <h2>{name}</h2>
      <p>Rp {price}</p>
    </div>
  );
}

function App() {
  return (
    <div className="wadah-utama">
      <h1 className="daftar-baju">Daftar Baju</h1>
      <div className="baju-container">
        <ItemComponent name="Kaos" price="85.000" />
        <ItemComponent name="Kemeja" price="150.000" />
      </div>
    </div>
  );
}

export default App;
