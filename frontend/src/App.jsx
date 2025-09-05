import { useState, useEffect } from "react";

const baseUrl = "http://localhost:3000/users";

function App() {
  const [users, setUsers] = useState([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [age, setAge] = useState("");
  const [userId, setUserId] = useState("");
  const [singleUser, setSingleUser] = useState(null);
  const [message, setMessage] = useState("");

  // Fetch all users
  const fetchUsers = async () => {
    try {
      const res = await fetch(baseUrl);
      const data = await res.json();
      setUsers(data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // Add a new user
  const addUser = async () => {
    if (!name || !email || !age) {
      setMessage("All fields are required");
      return;
    }

    try {
      const res = await fetch(baseUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, age }),
      });
      const data = await res.json();
      setMessage(JSON.stringify(data));
      setName(""); setEmail(""); setAge("");
      fetchUsers();
    } catch (err) {
      console.error(err);
      setMessage("Failed to add user");
    }
  };

  // Get user by ID
  const getUserById = async () => {
    if (!userId) return;

    try {
      const res = await fetch(`${baseUrl}/${userId}`);
      const contentType = res.headers.get("content-type");

      if (contentType && contentType.includes("application/json")) {
        const data = await res.json();
        setSingleUser(data);
      } else {
        const text = await res.text();
        setSingleUser({ error: text });
      }
    } catch (err) {
      console.error(err);
      setSingleUser({ error: "Failed to fetch user" });
    }
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial", color: "#333", backgroundColor: "#fff", minHeight: "100vh" }}>
      <h1>User Management</h1>

      {/* Add User */}
      <section style={{ marginBottom: "30px" }}>
        <h2>Add User</h2>
        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={e => setName(e.target.value)}
          style={{ padding: "5px", margin: "5px" }}
        />
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={e => setEmail(e.target.value)}
          style={{ padding: "5px", margin: "5px" }}
        />
        <input
          type="number"
          placeholder="Age"
          value={age}
          onChange={e => setAge(e.target.value)}
          style={{ padding: "5px", margin: "5px", width: "80px" }}
        />
        <button onClick={addUser} style={{ padding: "5px 10px", margin: "5px" }}>Add User</button>
        {message && <div style={{ marginTop: "10px", color: "green" }}>{message}</div>}
      </section>

      {/* Get User by ID */}
      <section style={{ marginBottom: "30px" }}>
        <h2>Get User by ID</h2>
        <input
          type="number"
          placeholder="User ID"
          value={userId}
          onChange={e => setUserId(e.target.value)}
          style={{ padding: "5px", margin: "5px", width: "80px" }}
        />
        <button onClick={getUserById} style={{ padding: "5px 10px", margin: "5px" }}>Get User</button>
        {singleUser && (
          <pre style={{
            background: "#f4f4f4",
            padding: "10px",
            color: "#000",
            borderRadius: "5px",
            marginTop: "10px"
          }}>
            {JSON.stringify(singleUser, null, 2)}
          </pre>
        )}
      </section>

      {/* List All Users */}
      <section>
        <h2>All Users</h2>
        <button onClick={fetchUsers} style={{ padding: "5px 10px", margin: "5px" }}>Refresh List</button>
        <div>
          {users.length === 0 && <p>No users found</p>}
          {users.map(u => (
            <div
              key={u.id}
              style={{
                border: "1px solid #ccc",
                padding: "10px",
                margin: "5px 0",
                borderRadius: "5px",
                backgroundColor: "#fafafa"
              }}
            >
              <strong>{u.name}</strong> (Email: {u.email}, Age: {u.age})
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default App;
