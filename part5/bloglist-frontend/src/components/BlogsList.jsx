import { Link } from "react-router-dom";
import Blog from "./Blog";
import Notification from "./Notification";

const BlogsList = ({
  blogs,
  error,
  message,
}) => {
  const sortedBlogs = blogs.sort((a, b) => b.likes - a.likes);

  return (
    <div>
      <h2>blogs</h2>
      <Notification
        message={error ? error : message}
        type={`${error ? "error" : "success"}`}
      />

      {/* <Togglable buttonLabel="create new blog" ref={formRef}>
            <CreateBlogForm onCreateBlog={handleAddBlog} />
          </Togglable> */}
      <ul>
        {sortedBlogs.map((blog) => (
        <li key={blog.id}>  <Link to={`/blogs/${blog.id}`}>{blog.title} by {blog.author}</Link></li>
        ))}
      </ul>
    </div>
  );
};

export default BlogsList;
