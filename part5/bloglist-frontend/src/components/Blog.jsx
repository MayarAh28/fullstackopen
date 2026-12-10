import { useState } from "react";

const blogStyle = {
  paddingTop: 10,
  paddingLeft: 2,
  border: "solid",
  borderWidth: 1,
  marginBottom: 5,
};

const Blog = ({ blog, onIncreaseLikes, user, onDelete }) => {
  const [visibleDetails, setVisibleDetails] = useState(false);

  

  const handleLikeClick = () => {
    const updatedBlog = {
      ...blog,
      likes: (blog.likes ?? 0) + 1,
    };
    onIncreaseLikes(updatedBlog);
  };

  const handleDelete = () => {
    onDelete(blog)
  }

  return (
    <div style={blogStyle} className="blog">
      <div>
        <span>
          {blog.title} {blog.author}             
        </span>
        <button onClick={() => setVisibleDetails(!visibleDetails)}>
          {visibleDetails ? "hide" : "show"}
        </button>
        {visibleDetails && (
          <div>
            <p>{blog.url}</p>
            <span>likes {blog.likes} </span>
            <button onClick={handleLikeClick}>like</button>
            <p>{blog?.user?.name}</p>
            {user?.username === blog?.user?.username && <button onClick={handleDelete}>remove</button>}
          </div>
        )}
      </div>
    </div>
  );
};

export default Blog;
