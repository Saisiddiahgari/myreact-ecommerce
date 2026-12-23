import { useState } from "react";

function Form2() {
  const [number, setNumber] = useState("");
  const [data, setData] = useState([]);

  function handleChange(event) {
    setNumber(event.target.value);
  }

  function handleSubmit(e) {
    e.preventDefault();

    Promise.all([
      fetch("https://dummyjson.com/users/1").then((res) => res.json()),
      fetch("https://dummyjson.com/products/1").then((res) => res.json()),
      fetch("https://dummyjson.com/recipes/1").then((res) => res.json()),
    ]).then((result) => {
      setData(result);
    });
  }

  return (
    <>
      <form onSubmit={handleSubmit}>
        <label>Enter your name:</label>
        <input
          type="text"
          value={number}
          onChange={handleChange}
        />
        <input type="submit" />
      </form>

      <h2>Dummy API Data</h2>

      {data.map((item, index) => (
        <div key={index}>
    
          {item.firstName && (
            <>
              <h3>User</h3>
              <p>Name: {item.firstName} {item.lastName}</p>
              <p>Email: {item.email}</p>
            </>
          )}

        
          {item.price && (
            <>
              <h3>Product</h3>
              <p>Title: {item.title}</p>
              <p>Price: ${item.price}</p>
            </>
          )}


          {item.ingredients && (
            <>
              <h3>Recipe</h3>
              <p>Name: {item.name}</p>
              <p>Cuisine: {item.cuisine}</p>
            </>
          )}

          <hr />
        </div>
      ))}
    </>
  );
}

export default Form2;