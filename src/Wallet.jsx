import React from "react";

function Wallet({ balance, addFunds, purchase}) {
  
  return (

    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <div className="bg-white shadow-lg rounded-xl p-6 w-full max-w-md text-center">
        <h2 className="text-xl font-semibold mb-4">💳 Wallet Balance</h2>
        <p className="text-3xl font-bold text-green-600 mb-6">${balance}</p>
        <div className="flex justify-center gap-4">
          <button
            onClick={() => addFunds(50)}
            className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600"
          >
            Add $50
          </button>
          <button
            onClick={() => purchase(20)}
            className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600"
          >
            Buy $20
          </button>
        </div>
      </div>
    </div>

  )
}

export default Wallet