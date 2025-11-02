import React, { useState, useMemo } from "react";

export default function DreamShop() {
  const [products] = useState([
    { id: 1, name: "Ноутбук", price: 25000, inStock: true },
    { id: 2, name: "Смартфон", price: 15000, inStock: false },
    { id: 3, name: "Навушники", price: 2000, inStock: true },
    { id: 4, name: "Монітор", price: 5000, inStock: true },
  ]);

  const [showOnlyInStock, setShowOnlyInStock] = useState(false);

  const visibleProducts = useMemo(() => {
    let list = [...products];

    if (showOnlyInStock) {
      list = list.filter((p) => p.inStock);
    }

    list.sort((a, b) => {
      if (!a.inStock && b.inStock) return 1;
      if (a.inStock && !b.inStock) return -1;

      return (a.price || 0) - (b.price || 0);
    });

    return list;
  }, [products, showOnlyInStock]);

  const inStockCount = products.filter((p) => p.inStock).length;

  const isEmpty = products.length === 0;

  return (
    <div style={{ maxWidth: 550, margin: "0 auto", padding: 16 }}>
      <h2>DreamShop 🛒</h2>

      <button onClick={() => setShowOnlyInStock((prev) => !prev)}>
        {showOnlyInStock ? "Показати всі" : "Показати тільки в наявності"}
      </button>

      {isEmpty ? (
        <p style={{ marginTop: 16 }}>Наразі немає товарів</p>
      ) : (
        <ul style={{ marginTop: 16, padding: 0, listStyle: "none" }}>
          {visibleProducts.map((product) => (
            <li
              key={product.id}
              style={{
                display: "flex",
                justifyContent: "space-between",
                background: "#f7f7f7",
                marginBottom: 8,
                padding: "8px 12px",
                borderRadius: 6,
              }}
            >
              <span>{product.name}</span>
              {product.inStock ? (
                <span>{product.price} грн</span>
              ) : (
                <span style={{ color: "gray", fontStyle: "italic" }}>
                  Немає в наявності
                </span>
              )}
            </li>
          ))}

          {visibleProducts.length === 0 && !isEmpty && (
            <li style={{ color: "gray", fontStyle: "italic" }}>
              Нічого не знайдено
            </li>
          )}
        </ul>
      )}

      <div style={{ marginTop: 12 }}>
        {inStockCount === 0 ? (
          <p style={{ color: "red", fontWeight: "bold" }}>Склад порожній</p>
        ) : (
          <p>У наявності: {inStockCount}</p>
        )}
      </div>
    </div>
  );
}
