import { useState } from "react";

function Form1() {
  const [number, setNumber] = useState("");
  const [posts, setPosts] = useState([]);

  function handleChange(event) {
    setNumber(event.target.value);
  }

  function handleSubmit(e) {
    e.preventDefault();

    Promise.all([
      fetch("https://dummyjson.com/posts/1").then((res) => res.json()),
      fetch("https://dummyjson.com/posts/2").then((res) => res.json()),
      fetch("https://dummyjson.com/posts/3").then((res) => res.json()),
    ]).then((data) => {
      setPosts(data);
    });
  }

  return (
    <>
      <form onSubmit={handleSubmit}>
        <label>
          Enter your name:
          <input
            type="text"
            value={number}
            onChange={handleChange}
          />
        </label>

        <input type="submit" />
      </form>

      <h2>Posts</h2>

      {posts.map((post) => (
        <div key={post.id}>
          <h3>{post.title}</h3>
          <p>{post.body}</p>
          <hr />
        </div>
      ))}
    </>
  );
}

export default Form1;

