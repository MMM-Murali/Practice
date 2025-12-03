import React, { useState, useEffect } from "react";
import axios from "axios";
import UserTD from "./UserTableData";
import Sample from "./Sample";
function UserDetails() {
  const [posts, setPosts] = useState([]);
  const [err, setErr] = useState(null);

  useEffect(() => {
    axios
      .get("https://jsonplaceholder.typicode.com/posts")
      .then(response => {
        const limitedData=response.data.slice(0,25)
        setPosts(limitedData);
      })
      .catch(error => {
        setErr(error.message);
      });
  }, []);

  if (err) return <p style={{ color: "red" }}>Error: {err}</p>;

  return (
    <div style={{ padding: "20px" }}>
      <h1 style={{color:" #333"}}>User Posts</h1>
      <ul style={{  padding: 0 }}>
        {posts.map(post => (
          <li key={post.id} style={{ marginBottom: "15px" }}>
            <h3>Title: {post.title}</h3>
            <p style={{ color: "gray" }}>Body: {post.body}</p>
          </li>
        ))}
      </ul>
      <UserTD/>
      <Sample/>
    </div>
  );
}


export default UserDetails;
