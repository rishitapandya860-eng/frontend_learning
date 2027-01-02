import { useState, useEffect } from "react";

function Users() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");       // what you type
  const [debounced, setDebounced] = useState(""); // updates after a pause
  const [ending, setEnding] = useState("all");    // filter
  const [order, setOrder] = useState("az");       // sort

  // fetch
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => {
        if (!res.ok) throw new Error("Could not load users");
        return res.json();
      })
      .then((data) => setUsers(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  // debounce
  useEffect(() => {
    const timer = setTimeout(() => setDebounced(search), 500);
    return () => clearTimeout(timer); // cancel old timer
  }, [search]);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;

  // search, filter, then sort
  const shown = users
    .filter((u) => u.name.toLowerCase().includes(debounced.toLowerCase()))
    .filter((u) => ending === "all" || u.email.endsWith(ending))
    .sort((a, b) =>
      order === "az" ? a.name.localeCompare(b.name) : b.name.localeCompare(a.name)
    );

  return (
    <div>
      <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search name..." />

      <select value={ending} onChange={(e) => setEnding(e.target.value)}>
        <option value="all">All emails</option>
        <option value=".biz">.biz</option>
        <option value=".net">.net</option>
        <option value=".org">.org</option>
      </select>

      <select value={order} onChange={(e) => setOrder(e.target.value)}>
        <option value="az">A to Z</option>
        <option value="za">Z to A</option>
      </select>

      {shown.length === 0 && <p>No users found.</p>}

      <div style={{ display: "flex", flexWrap: "wrap", gap: 14, marginTop: 12 }}>
        {shown.map((u) => (
          <div key={u.id} style={{ border: "1px solid gray", padding: 12, width: 220 }}>
            <h3>{u.name}</h3>
            <p>{u.email}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Users;