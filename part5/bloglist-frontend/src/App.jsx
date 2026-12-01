import { useState, useEffect } from "react";
import Blog from "./components/Blog";
import blogService from "./services/blogs";
import loginService from "./services/login";
import Notification from "./components/Notification";

const App = () => {
  const [blogs, setBlogs] = useState([]);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [user, setUser] = useState(null);
  const [error, setError] = useState(null);
  const [message, setMessage] = useState(null);
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [url, setUrl] = useState("");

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
    setUser(null);
  };

  const handleAddBlog = async (e) => {
    e.preventDefault();
    const newBlog = {
      title,
      author,
      url,
    };
    try {
      const blog = await blogService.create(newBlog);
      setBlogs((blogs) => [...blogs, blog]);
      setMessage(`a new blog ${title} by ${author} added`);
      setTimeout(() => {
        setMessage(null);
      }, 5000);
    } catch (error) {
      setError(error.message);
      setTimeout(() => {
        setError(null);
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
          <div>
            <h2>create new</h2>
            <form onSubmit={handleAddBlog}>
              <div>
                <label>
                  title:
                  <input
                    value={title}
                    onChange={({ target }) => setTitle(target.value)}
                  />
                </label>
              </div>
              <div>
                <label>
                  author:
                  <input
                    value={author}
                    onChange={({ target }) => setAuthor(target.value)}
                  />
                </label>
              </div>
              <div>
                <label>
                  url:
                  <input
                    value={url}
                    onChange={({ target }) => setUrl(target.value)}
                  />
                </label>
              </div>
              <button type="submit">create</button>
            </form>
          </div>
          {blogs.map((blog) => (
            <Blog key={blog.id} blog={blog} />
          ))}
        </div>
      ) : (
        loginForm()
      )}
    </>
  );
};

export default App;
