
import { useEffect, useState } from "react";

function Users() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function fetchUsers() {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          "https://jsonplaceholder.typicode.com/users",
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error("Failed to fetch users");
        }

        const data = await response.json();
        setUsers(data);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError("Unable to load users. Please try again.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchUsers();

    return () => controller.abort();
  }, []);

  return (
    <div className="page">
      <span className="tag">API INTEGRATION</span>
      <h1>Users Directory</h1>

      <p>
        User information is fetched from an external API
        using the useEffect hook.
      </p>

      {loading && <h3>Loading users...</h3>}

      {error && <p className="error">{error}</p>}

      {!loading && !error && (
        <div className="users-grid">
          {users.map((user) => (
            <div className="user-card" key={user.id}>
              <div className="avatar">
                {user.name.charAt(0)}
              </div>

              <h3>{user.name}</h3>
              <p>{user.email}</p>
              <span>{user.company.name}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Users;
