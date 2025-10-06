// import React, { useState } from "react";
// import { useNavigate, Link } from "react-router-dom";

// export default function Login({ setUser }) {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const navigate = useNavigate();

//   const handleLogin = async (e) => {
//     e.preventDefault();
//     const res = await fetch(`http://localhost:5000/users?email=${email}&password=${password}`);
//     const data = await res.json();
//     if (data.length > 0) {
//       setUser(data[0]); // store logged-in user
//       navigate("/");
//     } else {
//       alert("Invalid credentials");
//     }
//   };

//   return (
//     <div className="container mt-5" style={{ maxWidth: "400px" }}>
//       <h3>Login</h3>
//       <form onSubmit={handleLogin}>
//         <input className="form-control mb-2" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
//         <input className="form-control mb-2" type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />
//         <button className="btn btn-primary w-100" type="submit">Login</button>
//       </form>
//       <p className="mt-3">
//         Don’t have an account? <Link to="/register">Register</Link>
//       </p>
//     </div>
//   );
// }


import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

export default function Login({ setUser, setCart }) {  // ✅ also accept setCart
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    const res = await fetch(
      `http://localhost:5000/users?email=${email}&password=${password}`
    );
    const data = await res.json();

    if (data.length > 0) {
      const loggedUser = data[0];
      setUser(loggedUser);             // ✅ store logged-in user
      setCart(loggedUser.cart || []);  // ✅ load his cart from db
      navigate("/");
    } else {
      alert("Invalid credentials");
    }
  };

  return (
    <div className="container mt-5" style={{ maxWidth: "400px" }}>
      <h3>Login</h3>
      <form onSubmit={handleLogin}>
        <input
          className="form-control mb-2"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          className="form-control mb-2"
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button className="btn btn-primary w-100" type="submit">
          Login
        </button>
      </form>
      <p className="mt-3">
        Don’t have an account? <Link to="/register">Register</Link>
      </p>
    </div>
  );
}
