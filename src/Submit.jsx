import { useEffect, useState } from "react";
import "./Form1.css";

function Submit() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [name, setName] = useState("");

  // Get users from API
  useEffect(() => {
    fetch("https://dummyjson.com/users")
      .then((res) => res.json())
      .then((data) => {
        setUsers(data.users);
      });
  }, []);

  // Add user
  function addUser(e) {
    e.preventDefault();

    if (name === "") {
      alert("Enter name");
      return;
    }

    const newUser = {
      id: Date.now(),
      firstName: name
    };

    setUsers([...users, newUser]);
    setName("");
  }

  // Delete user
  function deleteUser(id) {
    const updatedUsers = users.filter(
      (user) => user.id !== id
    );

    setUsers(updatedUsers);
  }

  // Search users
  const filteredUsers = users.filter((user) =>
    user.firstName
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="app">

      <h1>👥 User Management</h1>

      {/* Add User */}
      <form onSubmit={addUser} className="form">
        <input
          type="text"
          placeholder="Enter user name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <button type="submit">
          Add User
        </button>
      </form>

      {/* Search */}
      <input
        className="search"
        type="text"
        placeholder="🔍 Search user..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* Users */}
      <div className="users">

        {filteredUsers.map((user) => (
          <div className="user-card" key={user.id}>

            <h2>
              {user.firstName}
            </h2>

            <p>
              User ID: {user.id}
            </p>

            <button
              className="delete"
              onClick={() => deleteUser(user.id)}
            >
              Delete
            </button>

          </div>
        ))}

      </div>

    </div>
  );
}

export default Submit;