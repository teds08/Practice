import { useState } from "react";

function Render() {
  // ✅ Array of 3 products
  const [products, setProducts] = useState([
    { id: 1, name: "Apple", price: 50, inStock: true },
    { id: 2, name: "Banana", price: 30, inStock: false },
    { id: 3, name: "Orange", price: 40, inStock: true }
  ]);

  // ✅ Track which product to show (default = first product)
  const [selectedId, setSelectedId] = useState(1);

  // ✅ Find the selected product from the array
  const product = products.find(p => p.id === selectedId);

  function HandleNameChange(e) {
    // Update only the selected product
    setProducts(products.map(p =>
      p.id === selectedId ? { ...p, name: e.target.value } : p
    ));
  }

  return (
    <div>
      {/* Dropdown to choose which product to render */}
      <select value={selectedId} onChange={(e) => setSelectedId(Number(e.target.value))}>
        {products.map(p => (
          <option key={p.id} value={p.id}>{p.name}</option>
        ))}
      </select>

      {/* Input to edit product name */}
      <input
        type="text"
        value={product.name}
        onChange={HandleNameChange}
      />

      {/* Show only 1 product */}
      <p>
        <i>{product.name}</i><br />
        Price: {product.price}<br />
        {product.inStock ? "In stock" : "Out of stock"}
      </p>
    </div>
  );
}

export default Render;
