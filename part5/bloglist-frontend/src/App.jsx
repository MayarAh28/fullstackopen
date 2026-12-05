import { useState, useEffect, useRef } from "react";
import Blog from "./components/Blog";
import blogService from "./services/blogs";
import loginService from "./services/login";
import Notification from "./components/Notification";
import Togglable from "./components/Togglable";
import CreateBlogForm from "./components/CreateBlogForm";

const App = () => {
  const [blogs, setBlogs] = useState([]);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [user, setUser] = useState(null);
  const [error, setError] = useState(null);
  const [message, setMessage] = useState(null);
  const formRef = useRef();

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

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const user = await loginService.login({ username, password });
      window.localStorage.setItem("user", JSON.stringify(user));
      blogService.setToken(user.token);
      setUser(user);

      setUsername("");
      setPassword("");
    } catch (error) {
      setError("wrong user name or password");
      setTimeout(() => {
        setError(null);
      }, 5000);
    }
  };

  const handleLogout = () => {
    window.localStorage.removeItem("user");
    blogService.setToken(null);
    setUser(null);
  };

  const handleAddBlog = async (newBlog) => {
    try {
      const blog = await blogService.create(newBlog);
      setBlogs((blogs) => [...blogs, blog]);
      setMessage(`a new blog ${blog.title} by ${blog.author} added`);
      setTimeout(() => {
        setMessage(null);
      }, 5000);
      formRef.current.toggleVisiblility();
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
    } catch (error) {
      setError(error.message);
      setTimeout(() => {
        setError("");
      }, 5000);
    }
  };

  const loginForm = () => {
    return (
      <div>
        <h2>log in to application</h2>
        <Notification
          message={error ? error : message}
          type={`${error ? "error" : "success"}`}
        />
        <form onSubmit={handleLogin}>
          <div>
            <label>
              username
              <input
                type="text"
                value={username}
                onChange={({ target }) => setUsername(target.value)}
              />
            </label>
          </div>
          <div>
            <label>
              password
              <input
                type="password"
                value={password}
                onChange={({ target }) => setPassword(target.value)}
              />
            </label>
          </div>
          <button type="submit">login</button>
        </form>
      </div>
    );
  };

  let sortedBlogs = blogs.sort((a, b) => b.likes - a.likes);

  return (
    <>
      {user ? (
        <div>
          <h2>blogs</h2>
          <Notification
            message={error ? error : message}
            type={`${error ? "error" : "success"}`}
          />

          <p>{user.name} logged in</p>
          <button onClick={handleLogout}>logout</button>
          <Togglable buttonLabel="create new blog" ref={formRef}>
            <CreateBlogForm onCreateBlog={handleAddBlog} />
          </Togglable>
          {sortedBlogs.map((blog) => (
            <Blog
              key={blog.id}
              blog={blog}
              onIncreaseLikes={handleIncreaseLikes}
              onDelete={handleDelete}
              user={user}
            />
          ))}
        </div>
      ) : (
        loginForm()
      )}
    </>
  );
};

export default App;
