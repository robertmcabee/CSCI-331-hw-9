"use client";

import { useEffect, useState } from "react";

export default function Store() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function loadProducts() {
      try {
        const response = await fetch(
          "https://fakestoreapi.com/products?limit=20",
          { signal: controller.signal },
        );

        if (!response.ok) {
          throw new Error(`Product request failed (${response.status})`);
        }

        const data = await response.json();
        setProducts(data);
      } catch (requestError) {
        if (!controller.signal.aborted) {
          setError(requestError.message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadProducts();
    return () => controller.abort();
  }, []);

  const filteredProducts = products.filter((product) =>
    product.title.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div>
      <h1 className="text-3xl font-bold text-slate-600">Store</h1>
      <a className="text-blue-500 hover:text-blue-700" href="/">
        Back to Home
      </a>
      <div>
        <label htmlFor="product-search">Search products: </label>
        <input
          id="product-search"
          type="search"
          value={search}
          className="border border-gray-300 my-12"
          onChange={(event) => setSearch(event.target.value)}
        />
      </div>
      {loading && <p>Loading products...</p>}
      {error && <p role="alert">Unable to load products: {error}</p>}
      {!loading && !error && (
        <table className="table-fixed">
          <thead>
            <tr className="border-b border-gray-200">
              <th>Title</th>
              <th>Image</th>
              <th>Price</th>
            </tr>
          </thead>
          <tbody>
            {filteredProducts.map((product) => (
              <tr className="border-b border-gray-200" key={product.id}>
                <td className="w-1/3">{product.title}</td>
                <td className="bg-gray-50 flex items-center justify-center w-full">
                  <img
                    src={product.image}
                    alt={product.title}
                    width="100"
                    height="100"
                  />
                </td>
                <td className="w-1/3 text-center font-bold">
                  ${product.price}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
