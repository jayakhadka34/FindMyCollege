import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function CartPage() {
  const [cart, setCart] = useState({ items: [] });
  const [loading, setLoading] = useState(true);
  const token = localStorage.getItem("token");
  const navigate = useNavigate();

  const fetchCart = async () => {
    if (!token) {
      setLoading(false);
      return;
    }
    try {
      const res = await axios.get("http://localhost:5001/api/cart", {
        headers: {
          Authorization: `Bearer ${token}`,
          client: "not-browser",
        },
      });
      setCart(res.data.cart || { items: [] });
    } catch (error) {
      console.error("Error fetching cart", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCart();
  }, []);

  const handleRemove = async (courseId) => {
    try {
      await axios.delete(`http://localhost:5001/api/cart/item/${courseId}`, {
        headers: {
          Authorization: `Bearer ${token}`,
          client: "not-browser",
        },
      });
      fetchCart();
    } catch (error) {
      console.error(error);
      alert("Error removing item");
    }
  };

  const handleClear = async () => {
    try {
      await axios.delete("http://localhost:5001/api/cart/clear", {
        headers: {
          Authorization: `Bearer ${token}`,
          client: "not-browser",
        },
      });
      fetchCart();
    } catch (error) {
      console.error(error);
      alert("Error clearing cart");
    }
  };

  const total =
    cart.items?.reduce((sum, item) => sum + (item.price || 0), 0) || 0;

  if (!token) {
    return (
      <div className="pt-24 max-w-3xl mx-auto px-4">
        <p className="text-center text-gray-600">
          Please{" "}
          <span
            onClick={() => navigate("/login")}
            className="text-indigo-600 cursor-pointer underline"
          >
            login
          </span>{" "}
          to view your cart.
        </p>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="pt-24 max-w-3xl mx-auto px-4">
        <p className="text-center text-gray-500">Loading cart...</p>
      </div>
    );
  }

  return (
    <div className="pt-24 max-w-4xl mx-auto px-4 pb-12">
      <h1 className="text-3xl font-bold mb-4">Your Cart</h1>

      {(!cart.items || cart.items.length === 0) ? (
        <p className="text-gray-600">Your cart is empty.</p>
      ) : (
        <>
          <div className="space-y-4 mb-6">
            {cart.items.map((item) => (
              <div
                key={item.courseId}
                className="flex gap-4 items-center bg-white rounded-lg shadow p-3"
              >
                {item.imageUrl && (
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    className="w-20 h-16 object-cover rounded"
                  />
                )}
                <div className="flex-1">
                  <h2 className="font-semibold">{item.title}</h2>
                  <p className="text-sm text-gray-500">
                    NPR {item.price}
                  </p>
                </div>
                <button
                  onClick={() => handleRemove(item.courseId)}
                  className="text-sm text-red-600 hover:underline"
                >
                  Remove
                </button>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between border-t pt-4">
            <div className="text-lg font-semibold">
              Total: <span className="text-emerald-600">NPR {total}</span>
            </div>
            <div className="flex gap-2">
              <button
                onClick={handleClear}
                className="px-3 py-2 text-sm rounded border border-gray-300 hover:bg-gray-100"
              >
                Clear Cart
              </button>
              <button
                onClick={() => navigate("/checkout")}
                className="px-4 py-2 text-sm rounded bg-indigo-600 text-white hover:bg-indigo-700"
              >
                Proceed to Checkout
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
