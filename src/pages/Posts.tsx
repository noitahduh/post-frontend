import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { type Post } from "../types/Post";

const API_URL = "http://localhost:3000";

function Posts() {
  const [posts, setPosts] = useState<Post[]>([]);

  const fetchPosts = async () => {
    const res = await fetch(`${API_URL}/posts`);
    const data: Post[] = await res.json();
    setPosts(data);
  };

  const deletePost = async (id: number) => {
    await fetch(`${API_URL}/posts/${id}`, {
      method: "DELETE",
    });
    fetchPosts();
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  return (
    <div>
      <h1>Posts</h1>
      <Link to="/create">Create Post</Link>

      {posts.map(post => (
        <div key={post.id}>
          <img src={post.imageUrl} width="200" />
          <h2>{post.title}</h2>
          <p>{post.description}</p>
          <button onClick={() => deletePost(post.id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}

export default Posts;