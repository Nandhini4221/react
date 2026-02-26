// import { useState } from "react";

// export default function Cart() {
//   let items = [
//     { id: 1, name: "Book", price: 200 },
//     { id: 2, name: "Pen", price: 20 },
//     {id:3, name:"Note",price: 40},

//   ];
//   let [cart, setCart] = useState([]);
//   let total = cart.reduce((sum, i) => sum + i.price, 0);

      
  

//   return (
//     <div style={{ maxWidth: "400px", margin: "50px auto", fontFamily: "Arial" }}>
//       <h2 style={{ textAlign: "center", color: "#333" }}>Shopping Cart</h2>
//       <h4 style={{ textAlign: "center" }}>
//         Items: {cart.length} | Total: ₹{total}
//       </h4>

//       {items.map((i) => (
//         <div
//           key={i.id}
//           style={{
//             display: "flex",
//             justifyContent: "space-between",
//             alignItems: "center",
//             margin: "10px 0",
//             padding: "10px",
//             border: "1px solid #ddd",
//             borderRadius: "5px",
//             background: "#f9f9f9",
//           }}
//         >
//           <span>
//             {i.id}.{i.name} - ₹{i.price}
//           </span>
//           <div>
//             <button
//               onClick={() => setCart([...cart, i])}
//               style={{
//                 marginRight: "5px",
//                 padding: "5px 10px",
//                 background: "#4caf50",
//                 color: "#fff",
//                 border: "none",
//                 borderRadius: "3px",
//                 cursor: "pointer",
//               }}
//             >
//               +
//             </button>
//           </div>
//         </div>
//       ))}
//     </div>
//   );
// }

import { useState } from "react";

export default function Cart() {


  let items = [
    { id: 1, name: "Book", price: 200 },
    { id: 2, name: "Pen", price: 20 },
    { id: 3, name: "Note", price: 40 }
  ];

  let [cart, setCart] = useState([]);


  let total = 0;
  for (let i = 0; i < cart.length; i++) {
    total = total + cart[i].price;
  }

  function addToCart(item) {
    setCart([...cart, item]);
  }

  return (
    <div>
      <h2>Shopping Cart</h2>
      <p>Items: {cart.length}</p>
      <p>Total: ₹{total}</p>

      <hr />

      {items.map((item) => (
        <div key={item.id}>
          <p>
            {item.name} - ₹{item.price}
          </p>
          <button onClick={() => addToCart(item)}>
            Add to Cart
          </button>
          <hr />
        </div>
      ))}
    </div>
  );
}
