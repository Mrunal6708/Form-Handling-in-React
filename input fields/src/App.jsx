import React, { useRef } from "react";

function LoginForm() {
  // Create refs for the input fields
  const usernameRef = useRef(null);
  const passwordRef = useRef(null);

  const handleSubmit = (e) => {
    e.preventDefault();

    // Access values directly from refs
    const username = usernameRef.current.value;
    const password = passwordRef.current.value;

    // Display values (for demo purposes)
    alert(`Username: ${username}\nPassword: ${password}`);

    // Or log to console
    console.log("Form submitted:", { username, password });
  };

  return (
    <form onSubmit={handleSubmit} style={{ maxWidth: "300px", margin: "auto" }}>
      <div>
        <label htmlFor="username">Username:</label><br />
        <input type="text" id="username" ref={usernameRef} required />
      </div>

      <div>
        <label htmlFor="password">Password:</label><br />
        <input type="password" id="password" ref={passwordRef} required />
      </div>

      <button type="submit">Login</button>
    </form>
  );
}

export default LoginForm;