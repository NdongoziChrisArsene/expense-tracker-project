import React, { useState } from "react";

export default function Expenses({ expenses, addExpense }) {
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");

  const handleAddExpense = (e) => {
    e.preventDefault();
    if (!amount || !category) return;

    addExpense(parseFloat(amount), category);

    setAmount("");
    setCategory("");
  };

  return (
    <div className="max-w-2xl mx-auto p-6 bg-white shadow-lg rounded-lg mt-10">
      <h2 className="text-2xl font-bold mb-4 text-gray-700">📊 Expenses</h2>

      <form onSubmit={handleAddExpense} className="flex gap-2 mb-6">
        <input
          type="number"
          className="border rounded w-1/3 p-2 focus:ring-2 focus:ring-blue-400 outline-none"
          placeholder="Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />
        <input
          type="text"
          className="border rounded flex-1 p-2 focus:ring-2 focus:ring-blue-400 outline-none"
          placeholder="Category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        />
        <button
          type="submit"
          className="bg-blue-500 text-white px-4 rounded hover:bg-blue-600"
        >
          Add
        </button>
      </form>

      <ul className="divide-y divide-gray-200">
        {expenses.map((exp) => (
          <li key={exp.id} className="py-2 flex justify-between">
            <span className="text-gray-600">{exp.category}</span>
            <span className="font-semibold text-red-500">
              -${exp.amount.toFixed(2)}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
































// import React, { useState } from "react";

// export default function Expenses() {
//   const [amount, setAmount] = useState("");
//   const [category, setCategory] = useState("");
//   const [expenses, setExpenses] = useState([]);

//   const handleAddExpense = (e) => {
//     e.preventDefault();
//     if (!amount || !category) return;

//     const newExpense = {
//       id: Date.now(),
//       amount: parseFloat(amount),
//       category,
//     };

//     setExpenses([...expenses, newExpense]);
//     setAmount("");
//     setCategory("");
//     console.log("Added expense:", newExpense);
//   };

//   return (
//     <div className="max-w-2xl mx-auto p-6 bg-white shadow-lg rounded-lg mt-10">
//       <h2 className="text-2xl font-bold mb-4 text-gray-700">📊 Expenses</h2>

//       <form onSubmit={handleAddExpense} className="flex gap-2 mb-6">
//         <input
//           type="number"
//           className="border rounded w-1/3 p-2 focus:ring-2 focus:ring-blue-400 outline-none"
//           placeholder="Amount"
//           value={amount}
//           onChange={(e) => setAmount(e.target.value)}
//         />
//         <input
//           type="text"
//           className="border rounded flex-1 p-2 focus:ring-2 focus:ring-blue-400 outline-none"
//           placeholder="Category"
//           value={category}
//           onChange={(e) => setCategory(e.target.value)}
//         />
//         <button
//           type="submit"
//           className="bg-blue-500 text-white px-4 rounded hover:bg-blue-600"
//         >
//           Add
//         </button>
//       </form>

//       <ul className="divide-y divide-gray-200">
//         {expenses.map((exp) => (
//           <li key={exp.id} className="py-2 flex justify-between">
//             <span className="text-gray-600">{exp.category}</span>
//             <span className="font-semibold text-red-500">
//               -${exp.amount.toFixed(2)}
//             </span>
//           </li>
//         ))}
//       </ul>
//     </div>
//   );
// }

































// import React from "react";

// function Expenses() {
//   return (
//   <div className="max-w-2xl mx-auto p-6 bg-white shadow-lg rounded-lg mt-10">
//     <h2 className="text-2xl font-bold mb-4 text-gray-700">📊 Expenses</h2>
    
//     <form onSubmit={addExpense} className="flex gap-2 mb-6">
//       <input
//         className="border rounded w-1/3 p-2 focus:ring-2 focus:ring-blue-400 outline-none"
//         placeholder="Amount"
//         value={amount}
//         onChange={(e) => setAmount(e.target.value)}
//       />
//       <input
//         className="border rounded flex-1 p-2 focus:ring-2 focus:ring-blue-400 outline-none"
//         placeholder="Category"
//         value={category}
//         onChange={(e) => setCategory(e.target.value)}
//       />
//       <button className="bg-blue-500 text-white px-4 rounded hover:bg-blue-600">
//         Add
//       </button>
//     </form>

//     <ul className="divide-y divide-gray-200">
//       {expenses.map(exp => (
//         <li key={exp.id} className="py-2 flex justify-between">
//           <span className="text-gray-600">{exp.category}</span>
//           <span className="font-semibold text-red-500">-${exp.amount}</span>
//         </li>
//       ))}
//     </ul>
//   </div>

//  );
// }

// export default Expenses;