
import { useState } from "react";
import "./App.css";

function App() {
  const [posts, setPosts] = useState(["nodejs"]);
  const [search, setSearch] = useState("");
  const [filtered, setFiltered] = useState(["nodejs"]);
  const [newPost, setNewPost] = useState("");
  const [page, setPage] = useState("home");

  const handleSearch = () => {
    setFiltered(
      posts.filter((post) =>
        post.toLowerCase().includes(search.toLowerCase())
      )
    );
  };

  const handleCreate = (e) => {
    e.preventDefault();
    if (!newPost.trim()) return;

    setPosts([...posts, newPost]);
    setFiltered([...posts, newPost]);
    setNewPost("");
    setPage("home");
  };

  const handleLogout = () => {
    alert("Logged out successfully!");
  };

  return (
    <div className="app">
      <nav className="navbar">
        <h3>React Blog</h3>

        <div className="nav-buttons">
          <button className="home-btn" onClick={() => setPage("home")}>
            Home
          </button>

          <button className="create-btn" onClick={() => setPage("create")}>
            Create Post
          </button>

          <button className="logout-btn" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </nav>

      <main className="container">
        {page === "home" ? (
          <div className="blog-card">
            <label>Blog Posts</label>

            <input
              type="text"
              placeholder="Search posts..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <button className="search-btn" onClick={handleSearch}>
              Search
            </button>

            <div className="post-list">
              {filtered.map((post, index) => (
                <p key={index}>
                  <a href="#post">{post}</a>
                </p>
              ))}
              {filtered.length === 0 && <p>No posts found.</p>}
            </div>
          </div>
        ) : (
          <div className="blog-card">
            <h3>Create Post</h3>

            <form onSubmit={handleCreate}>
              <input
                type="text"
                placeholder="Enter post title"
                value={newPost}
                onChange={(e) => setNewPost(e.target.value)}
              />

              <button className="search-btn" type="submit">
                Create Post
              </button>
            </form>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
