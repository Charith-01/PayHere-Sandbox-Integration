import React, { useState } from "react";
import axios from "axios";

function Checkout() {
  const [form, setForm] = useState({
    items: "Test Product",
    amount: "1000.00",
    currency: "LKR",
    first_name: "John",
    last_name: "Doe",
    email: "john@example.com",
    phone: "0771234567"
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handlePay = async () => {
    try {
      // Generate unique order_id for every payment
      const paymentForm = { ...form, order_id: "ORDER_" + Date.now() };

      const res = await axios.post("http://localhost:5000/pay", paymentForm);
      const data = res.data;

      // Create a form and submit to PayHere Sandbox
      const formElement = document.createElement("form");
      formElement.method = "POST";
      formElement.action = "https://sandbox.payhere.lk/pay/checkout";

      for (let key in data) {
        const input = document.createElement("input");
        input.type = "hidden";
        input.name = key;
        input.value = data[key];
        formElement.appendChild(input);
      }

      document.body.appendChild(formElement);
      formElement.submit();
    } catch (error) {
      console.error(error);
      alert("Payment request failed");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Checkout</h2>
      <input
        name="first_name"
        placeholder="First Name"
        value={form.first_name}
        onChange={handleChange}
      /><br /><br />
      <input
        name="last_name"
        placeholder="Last Name"
        value={form.last_name}
        onChange={handleChange}
      /><br /><br />
      <input
        name="email"
        placeholder="Email"
        value={form.email}
        onChange={handleChange}
      /><br /><br />
      <input
        name="phone"
        placeholder="Phone"
        value={form.phone}
        onChange={handleChange}
      /><br /><br />
      <input
        name="amount"
        placeholder="Amount"
        value={form.amount}
        onChange={handleChange}
      /><br /><br />
      <button onClick={handlePay}>Pay Now</button>
    </div>
  );
}

export default Checkout;
