import { useState } from "react";

function Form() {
  const [name, setName] = useState("");
  const [result, setResult] = useState(null);

  function handleChange(e) {
    setName(e.target.value);
  }

  async function handleSubmit(e) {
    e.preventDefault();

    const response = await fetch("https://dummyjson.com/users/add", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        firstName: name,
      }),
    });

    const data = await response.json();
    setResult(data); // Store API response
  }

  return (
    <>
      <form onSubmit={handleSubmit}>
        <label>
          Enter your name:
          <input
            type="text"
            value={name}
            onChange={handleChange}
          />
        </label>
        <input type="submit" />
      </form>

      {result && (
        <div>
          <h3>API Response</h3>
          <p><b>ID:</b> {result.id}</p>
          <p><b>First Name:</b> {result.firstName}</p>
        </div>
      )}
    </>
  );
}

export default Form;