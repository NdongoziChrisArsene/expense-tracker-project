import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Register from "./Register";   
import Login from "./Login";        
import Wallet from "./Wallet";
import Dashboard from "./Dashboard";
import Expenses from "./Expenses";
import Navbar from "./Navbar";
import React, { useState } from "react";

function App() {
  const [balance, setBalance] = useState(100);
  const [expenses, setExpenses] = useState([]); // lift expenses state here

  const addFunds = (amount) => setBalance((prev) => prev + amount);

  const purchase = (amount, category = "Misc") => {
    if (balance >= amount) {
      setBalance((prev) => prev - amount);
      // add purchase as expense
      setExpenses((prev) => [...prev, { id: Date.now(), amount, category }]);
    } else {
      alert("Not enough balance!");
    }
  };

  const addExpense = (amount, category) => {
    setExpenses((prev) => [...prev, { id: Date.now(), amount, category }]);
  };

  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Navigate to="/login" />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route
          path="/wallet"
          element={<Wallet balance={balance} addFunds={addFunds} purchase={purchase} />}
        />
        <Route
          path="/expenses"
          element={<Expenses expenses={expenses} addExpense={addExpense} />}
        />
        <Route path="/dashboard" element={<Dashboard expenses={expenses} />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

















































// // App.jsx
// import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
// import Register from "./Register";   
// import Login from "./Login";        
// import Wallet from "./Wallet";
// import Dashboard from "./Dashboard";
// import Expenses from "./Expenses";
// import Navbar from "./Navbar";
// import React, { useState } from "react";

// function App() {
//   // 💰 Wallet state
//   const [balance, setBalance] = useState(100); // starting balance

//   // ➕ Add funds
//   const addFunds = (amount) => {
//     setBalance((prev) => prev + amount);
//   };

//   // 🛒 Purchase
//   const purchase = (amount) => {
//     if (balance >= amount) {
//       setBalance((prev) => prev - amount);
//     } else {
//       alert("Not enough balance!");
//     }
//   };

//   return (
//     <BrowserRouter>
//       <Navbar />
//       <Routes>
//         <Route path="/" element={<Navigate to="/login" />} />
//         <Route path="/register" element={<Register />} />
//         <Route path="/login" element={<Login />} />
        
//         {/* ✅ Pass props to Wallet */}
//         <Route
//           path="/wallet"
//           element={<Wallet balance={balance} addFunds={addFunds} purchase={purchase} />}
//         />

//         <Route path="/expenses" element={<Expenses />} />
//         <Route path="/dashboard" element={<Dashboard expenses={[]} />} />
//       </Routes>
//     </BrowserRouter>
//   );
// }

// export default App;































// import { BrowserRouter, Routes, Route } from "react-router-dom";
// import Register from "./Register";   
// import Login from "./Login";        
// import Wallet from "./Wallet";
// import Dashboard from "./Dashboard";
// import Expenses from "./Expenses";
// import Navbar from "./Navbar";
// import { Navigate } from "react-router-dom";


// function app(){
// return(
// <BrowserRouter>
//     <Navbar />
//       <Routes>
//         <Route path="/" element={<Navigate to="/login" />} />
//         <Route path="/register" element={<Register />} />
//         <Route path="/login" element={<Login />} />
//         <Route path="/wallet" element={<Wallet />} />
//         <Route path="/expenses" element={<Expenses />} />
//         <Route path="/dashboard" element={<Dashboard expenses={[]} />} />
//       </Routes>
// </BrowserRouter>

// )
// }


// export default app;










// import { BrowserRouter, Routes, Route } from "react-router-dom";
// import Register from "./Register";   
// import Login from "./Login";        
// import Wallet from "./Wallet";
// import Dashboard from "./Dashboard";
// import Expenses from "./Expenses";
// import Navbar from "./Navbar";


// function App() {
//   return (
//     <BrowserRouter>
//       <Navbar />
//       <Routes>
//         <Route path="/register" element={<Register />} />
//         <Route path="/login" element={<Login />} />
//         <Route path="/wallet" element={<Wallet />} />
//         <Route path="/expenses" element={<Expenses />} />
//         <Route path="/dashboard" element={<Dashboard expenses={[]} />} />
//       </Routes>
//     </BrowserRouter>
//   );
// }

// export default App;




// import { BrowserRouter, Routes, Route } from "react-router-dom";
// import Register from "./pages/Register";
// import Login from "./pages/Login";
// import Wallet from "./pages/Wallet";
// import Expenses from "./pages/Expenses";
// import Dashboard from "./pages/Dashboard";
// import Navbar from "./components/Navbar";

















// import Navbar from "./components/Navbar";
// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './App.css'

// function App() {
//   const [count, setCount] = useState(0)

//   return (
//     <>
//       <div>
//         <a href="https://vite.dev" target="_blank">
//           <img src={viteLogo} className="logo" alt="Vite logo" />
//         </a>
//         <a href="https://react.dev" target="_blank">
//           <img src={reactLogo} className="logo react" alt="React logo" />
//         </a>
//       </div>
//       <h1>Vite + React</h1>
//       <div className="card">
//         <button onClick={() => setCount((count) => count + 1)}>
//           count is {count}
//         </button>
//         <p>
//           Edit <code>src/App.jsx</code> and save to test HMR
//         </p>
//       </div>
//       <p className="read-the-docs">
//         Click on the Vite and React logos to learn more
//       </p>
//       <BrowserRouter>
//          <Navbar />
//            <Routes>
//              {/* your routes */}
//            </Routes>
//       </BrowserRouter>
//     </>
//   )
// }

// export default App
