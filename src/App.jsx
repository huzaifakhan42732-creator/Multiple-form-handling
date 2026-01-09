import { useState } from "react";
import "./App.css";

export default function App() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: ""
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);

    if (form.name && form.email && form.password) {
      console.log("User Data:", form);
      alert("Signup Successful!");
      setForm({ name: "", email: "", password: "" });
      setSubmitted(false);
    }
  };

  return (
    <div className="container">
      <form className="form" onSubmit={handleSubmit}>
        <h2>Create Account</h2>

        <input
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Full Name"
        />

        {submitted && !form.name && <span>Name is required</span>}

        <input
          name="email"
          value={form.email}
          onChange={handleChange}
          placeholder="Email"
        />

        {submitted && !form.email && <span>Email is required</span>}

        <input
          type="password"
          name="password"
          value={form.password}
          onChange={handleChange}
          placeholder="Password"
        />

        {submitted && !form.password && <span>Password is required</span>}

        <button>Sign Up</button>
      </form>
    </div>
  );
}
