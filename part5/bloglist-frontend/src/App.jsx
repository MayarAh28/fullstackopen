import { useState, useEffect, useRef } from "react";
import Blog from "./components/Blog";
import blogService from "./services/blogs";
import Notification from "./components/Notification";
import Togglable from "./components/Togglable";
import CreateBlogForm from "./components/CreateBlogForm";
import { Link, Route, Routes, useMatch, useNavigate } from "react-router-dom";
import Login from "./components/LoginForm";
import BlogsList from "./components/BlogsList";
import { Container } from "@mui/material";

const App = () => {
  const [blogs, setBlogs] = useState([]);

  const [user, setUser] = useState(null);
  const [error, setError] = useState(null);
  const [message, setMessage] = useState(null);
  const navigate = useNavigate();

  const match = useMatch("/blogs/:id");
  const blog = match ? blogs.find((blog) => blog.id === match.params.id) : null;

  useEffect(() => {
    const loggedInUser = window.localStorage.getItem("user");
    if (loggedInUser) {
      const user = JSON.parse(loggedInUser);
      setUser(user);
      blogService.setToken(user.token);
    }
  }, []);

  useEffect(() => {
    blogService.getAll().then((blogs) => setBlogs(blogs));
  }, []);

  const handleLogout = () => {
    window.localStorage.removeItem("user");
    blogService.setToken(null);
    setUser(null);
    navigate("/");
  };

  const handleAddBlog = async (newBlog) => {
    try {
      const blog = await blogService.create(newBlog);
      setBlogs((blogs) => [...blogs, blog]);
      setMessage(`a new blog ${blog.title} by ${blog.author} added`);
      setTimeout(() => {
        setMessage(null);
      }, 5000);
      navigate("/")
    } catch (error) {
      setError(error.message);
      setTimeout(() => {
        setError(null);
      }, 5000);
    }
  };

  const handleIncreaseLikes = async (updatedBlog) => {
    try {
      const returnedBlog = await blogService.increaseLikes(updatedBlog);
      setBlogs((blogs) =>
        blogs.map((blog) => (blog.id === returnedBlog.id ? returnedBlog : blog))
      );
    } catch (error) {
      setError(error.message);
      setTimeout(() => {
        setError("");
      }, 5000);
    }
  };

  const handleDelete = async (blog) => {
    if (!window.confirm(`Remove blog "${blog.title}" by ${blog.author}?`)) {
      return;
    }
    try {
      await blogService.deleteBlog(blog.id);
      setBlogs((blogs) => blogs.filter((b) => b.id !== blog.id));
      navigate("/")
    } catch (error) {
      setError(error.message);
      setTimeout(() => {
        setError("");
      }, 5000);
    }
  };

  const padding = {
    padding: "5px",
  };
  return (
    <Container>
      <div>
        <Link to={"/"} style={padding}>
          blogs
        </Link>
        {user ? (
          <>
            <Link to={"/create"} style={padding}>
              new blog
            </Link>
            <button onClick={handleLogout}>logout</button>
          </>
        ) : (
          <Link to={"/login"} style={padding}>
            login
          </Link>
        )}
      </div>

      <Routes>
        <Route
          path="/"
          element={
            <BlogsList
              blogs={blogs}
              error={error}
              message={message}
              onIncreaseLikes={handleIncreaseLikes}
              onDelete={handleDelete}
              user={user}
            />
          }
        />
        <Route
          path="/login"
          element={
            <Login
              error={error}
              message={message}
              setUser={setUser}
              setError={setError}
            />
          }
        />
        <Route
          path="/blogs/:id"
          element={
            <Blog
              blog={blog}
              onIncreaseLikes={handleIncreaseLikes}
              onDelete={handleDelete}
              user={user}
            />
          }
        />
        <Route
          path="/create"
          element={<CreateBlogForm onCreateBlog={handleAddBlog} />}
        />
      </Routes>
    </Container>
  );
};

export default App;
