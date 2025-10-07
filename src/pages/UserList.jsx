// src/pages/UserList.jsx
import React, { useEffect, useState } from "react";
import { fetchUsers } from "../api/userApi";  // ✅ API import
// Dummy add/update functions (replace with real API calls as needed)
async function addUser(newUser) {
  console.log("Adding user:", newUser);
  // Simulate API call
  return { ...newUser, id: Math.floor(Math.random() * 10000) };
}

async function updateUser(updatedUser) {
  // Simulate API call
  return updatedUser;
}

export default function UserList() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [showAddForm, setShowAddForm] = useState(false);
  const [showUpdateForm, setShowUpdateForm] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", city: "" });
  const [updateId, setUpdateId] = useState(null);

  useEffect(() => {
    async function loadUsers() {
      const data = await fetchUsers();
      setUsers(data);
    }
    loadUsers();
  }, []);

  // Add user handler
  const handleAddUser = async (e) => {
    e.preventDefault();
    const newUser = {
      name: formData.name,
      email: formData.email,
      address: { city: formData.city },
    };
    const added = await addUser(newUser);
    setUsers([...users, added]);
    setFormData({ name: "", email: "", city: "" });
    setShowAddForm(false);
  };

  // Update user handler
  const handleUpdateUser = async (e) => {
    e.preventDefault();
    const updated = {
      ...users.find((u) => u.id === updateId),
      name: formData.name,
      email: formData.email,
      address: { city: formData.city },
    };
    const result = await updateUser(updated);
    setUsers(users.map((u) => (u.id === updateId ? result : u)));
    setFormData({ name: "", email: "", city: "" });
    setShowUpdateForm(false);
    setUpdateId(null);
  };

  // Open update form with user data
  const openUpdateForm = (user) => {
    setFormData({ name: user.name, email: user.email, cityhandleAddUser: user.address.city });
    setUpdateId(user.id);
    setShowUpdateForm(true);
  };

  // Filter by name or city
  const filteredUsers = users.filter(
    (user) =>
      user.name.toLowerCase().includes(search.toLowerCase()) ||
      user.address.city.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <h2>User List 👥</h2>
      <input
        type="text"
        placeholder="Search by name or city"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{
          marginBottom: "15px",
          padding: "8px",
          width: "300px",
        }}
      />
      <button onClick={() => setShowAddForm(true)} style={{ marginLeft: "10px", padding: "8px" }}>
        Add User
      </button>

      {/* Add User Form */}
      {showAddForm && (
        <form onSubmit={handleAddUser} style={{ margin: "20px 0" }}>
          <h3>Add User</h3>
          <input
            type="text"
            placeholder="Name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            required
            style={{ marginRight: "10px" }}
          />
          <input
            type="email"
            placeholder="Email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            required
            style={{ marginRight: "10px" }}
          />
          <input
            type="text"
            placeholder="City"
            value={formData.city}
            onChange={(e) => setFormData({ ...formData, city: e.target.value })}
            required
            style={{ marginRight: "10px" }}
          />
          <button type="submit">Add</button>
          <button type="button" onClick={() => setShowAddForm(false)} style={{ marginLeft: "10px" }}>
            Cancel
          </button>
        </form>
      )}

      {/* Update User Form */}
      {showUpdateForm && (
        <form onSubmit={handleUpdateUser} style={{ margin: "20px 0" }}>
          <h3>Update User</h3>
          <input
            type="text"
            placeholder="Name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            required
            style={{ marginRight: "10px" }}
          />
          <input
            type="email"
            placeholder="Email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            required
            style={{ marginRight: "10px" }}
          />
          <input
            type="text"
            placeholder="City"
            value={formData.city}
            onChange={(e) => setFormData({ ...formData, city: e.target.value })}
            required
            style={{ marginRight: "10px" }}
          />
          <button type="submit">Update</button>
          <button type="button" onClick={() => setShowUpdateForm(false)} style={{ marginLeft: "10px" }}>
            Cancel
          </button>
        </form>
      )}

      <table border="1" cellPadding="10" cellSpacing="0">
        <thead style={{ background: "#f0f0f0" }}>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>City</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredUsers.length > 0 ? (
            filteredUsers.map((user) => (
              <tr key={user.id}>
                <td>{user.id}</td>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td>{user.address.city}</td>
                <td>
                  <button onClick={() => openUpdateForm(user)} style={{ padding: "4px 8px" }}>
                    Update
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="5">No users found 🚫</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
  function Counter() {
  const [count, setCount] = React.useState(0);
  return (
    <button onClick={() => setCount(count + 1)}>Clicked {count} times</button>
  );
}

}

