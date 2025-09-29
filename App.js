import React from 'react';
import './App.css';
import Navbar from './Component/Navbar/Navbar';
import HomeScreen from './Screen/HomeScreen/HomeScreen'; 

function App() {
  return (
    <div className="App">
      <Navbar />
      <HomeScreen/> 
    </div>
  );
}

export default App;
