import React, { useEffect, useState } from "react";
import axios from "axios";

export default function Checkout() {
  const [cart, setCart] = useState({ items: [] });
  const [loading, setLoading] = useState(true);
  const token = localStorage.getItem("token");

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

  const total =
    cart.items?.reduce((sum, item) => sum + (item.price || 0), 0) || 0;

  const handleEsewaPayment = () => {
    const params = {
      amt: total,
      psc: 0,
      pdc: 0,
      txAmt: 0,
      tAmt: total,
      pid: "COURSE-" + Date.now(),
      scd: "EPAYTEST", // test merchant code
      su: "http://localhost:5173/payment-success",
      fu: "http://localhost:5173/payment-failed",
    };

    let form = document.createElement("form");
    form.setAttribute("method", "POST");
    form.setAttribute("action", "https://uat.esewa.com.np/epay/main");

    Object.keys(params).forEach((key) => {
      let input = document.createElement("input");
      input.type = "hidden";
      input.name = key;
      input.value = params[key];
      form.appendChild(input);
    });

    document.body.appendChild(form);
    form.submit();
  };

  const handleKhaltiPayment = () => {
    alert(
      "Khalti integration: here you will add Khalti Checkout widget with your public key."
    );
    // Normally you would:
    // - Include Khalti script
    // - Initialize KhaltiCheckout with config (publicKey, productIdentity, productName, amount)
    // - OnSuccess -> verify payment on your backend
  };

  if (!token) {
    return (
      <div className="pt-24 max-w-3xl mx-auto px-4">
        <p className="text-center text-gray-600">
          Please login to proceed to checkout.
        </p>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="pt-24 max-w-3xl mx-auto px-4">
        <p className="text-center text-gray-500">Loading checkout...</p>
      </div>
    );
  }

  if (!cart.items || cart.items.length === 0) {
    return (
      <div className="pt-24 max-w-3xl mx-auto px-4">
        <p className="text-center text-gray-600">
          Your cart is empty. Add some courses first.
        </p>
      </div>
    );
  }

  return (
    <div className="pt-24 max-w-3xl mx-auto px-4 pb-12">
      <h1 className="text-3xl font-bold mb-4">Checkout</h1>
      <div className="bg-white rounded-xl shadow p-4 mb-4">
        <h2 className="font-semibold mb-2">Order Summary</h2>
        <ul className="text-sm text-gray-700 space-y-1 mb-3">
          {cart.items.map((item) => (
            <li key={item.courseId} className="flex justify-between">
              <span>{item.title}</span>
              <span>NPR {item.price}</span>
            </li>
          ))}
        </ul>
        <div className="flex justify-between font-semibold border-t pt-2">
          <span>Total</span>
          <span className="text-emerald-600">NPR {total}</span>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <button
          onClick={handleEsewaPayment}
          className="w-full bg-green-600 text-white py-3 rounded-lg hover:bg-green-700"
        >
          Pay with eSewa
        </button>
        <button
          onClick={handleKhaltiPayment}
          className="w-full bg-purple-600 text-white py-3 rounded-lg hover:bg-purple-700"
        >
          Pay with Khalti
        </button>
      </div>
    </div>
  );
}
