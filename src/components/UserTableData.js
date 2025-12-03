import { useState, useEffect } from "react";
import axios from "axios";

function UserTD() {
  const [user, setUser] = useState([]);
  const [err, setErr] = useState(null);

  useEffect(() => {
    axios
      .get("https://jsonplaceholder.typicode.com/posts")
      .then(response => {
        const limitedData = response.data.slice(0, 20); 
        setUser(limitedData);
      })
      .catch(err => {
        setErr(err.message);
      });
  }, []);

  if (err) return <p>Error: {err}</p>;

  return (
    <div style={{ padding: "20px" }}>
      <h1>User Posts In Table</h1>
      <table border="1" cellPadding="20px" cellSpacing="0" >
        <thead>
          <tr cellPadding="">
            <th>ID</th>
            <th>Title</th>
            <th>Body</th>
          </tr>
        </thead>
        <tbody>
          {user.map(post => (
            <tr key={post.id}>
              <td>{post.id}</td>
              <td>{post.title}</td>
              <td>{post.body}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default UserTD;
