import { useState } from "react";

export default function LoginForm({ login }) {
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await login();
    setSuccess(true);
  };

  if (success) {
    return <h2>Welcome back!</h2>;
  }

  return (
    <form onSubmit={handleSubmit}>
      <label>
        Email
        <input aria-label="email" />
      </label>

      <label>
        Password
        <input aria-label="password" type="password" />
      </label>

      <button type="submit">Submit</button>
    </form>
  );
}
