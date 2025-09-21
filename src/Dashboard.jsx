import { PieChart, Pie, Cell, Tooltip, Legend } from "recharts";

export default function Dashboard({ expenses }) {
  const data = expenses.reduce((acc, exp) => {
    const found = acc.find(i => i.name === exp.category);
    if (found) {
      found.value += exp.amount;
    } else {
      acc.push({ name: exp.category, value: exp.amount });
    }
    return acc;
  }, []);

  const COLORS = ["#0088FE", "#FF8042", "#00C49F", "#FFBB28", "#A855F7"];

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <div className="bg-white shadow-lg rounded-lg p-6 w-full max-w-lg">
        <h2 className="text-2xl font-bold mb-6 text-center text-gray-700">
          📈 Spending Breakdown
        </h2>
        {data.length > 0 ? (
          <PieChart width={400} height={400}>
            <Pie
              data={data}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              outerRadius={120}
              label
            >
              {data.map((_, i) => (
                <Cell key={i} fill={COLORS[i % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip />
            <Legend />
          </PieChart>
        ) : (
          <p className="text-center text-gray-500">No expenses added yet.</p>
        )}
      </div>
    </div>
  );
}

























// import { PieChart, Pie, Cell, Tooltip, Legend } from "recharts";

// export default function Dashboard({ expenses }) {
//   const data = expenses.reduce((acc, exp) => {
//     const found = acc.find(i => i.name === exp.category);
//     if (found) {
//       found.value += exp.amount;
//     } else {
//       acc.push({ name: exp.category, value: exp.amount });
//     }
//     return acc;
//   }, []);

//   const COLORS = ["#0088FE", "#FF8042", "#00C49F", "#FFBB28", "#A855F7"];

//   return (
//     <div className="flex justify-center items-center min-h-screen bg-gray-100">
//       <div className="bg-white shadow-lg rounded-lg p-6 w-full max-w-lg">
//         <h2 className="text-2xl font-bold mb-6 text-center text-gray-700">
//           📈 Spending Breakdown
//         </h2>
//         {data.length > 0 ? (
//           <PieChart width={400} height={400}>
//             <Pie
//               data={data}
//               dataKey="value"
//               nameKey="name"
//               cx="50%"
//               cy="50%"
//               outerRadius={120}
//               label
//             >
//               {data.map((_, i) => (
//                 <Cell key={i} fill={COLORS[i % COLORS.length]} />
//               ))}
//             </Pie>
//             <Tooltip />
//             <Legend />
//           </PieChart>
//         ) : (
//           <p className="text-center text-gray-500">No expenses added yet.</p>
//         )}
//       </div>
//     </div>
//   );
// }
