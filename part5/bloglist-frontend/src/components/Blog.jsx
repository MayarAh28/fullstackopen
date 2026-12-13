const Blog = ({ blog, onIncreaseLikes, user, onDelete }) => {
  if (!blog) return null;
  const handleLikeClick = () => {
    const updatedBlog = {
      ...blog,
      likes: (blog.likes ?? 0) + 1,
    };
    onIncreaseLikes(updatedBlog);
  };

  const handleDelete = () => {
    onDelete(blog);
  };

  return (
    <div className="blog">
      <div>
        <h3>
          {blog.author} : {blog.title}
        </h3>
        <div>
          <p>{blog.url}</p>
          <span>likes {blog.likes} </span>
          {user && <button onClick={handleLikeClick}>like</button>}
          <p>Added by {blog?.user?.name}</p>
          {user && user?.username === blog?.user?.username && (
            <button onClick={handleDelete}>remove</button>
          )}
        </div>
      </div>
    </div>
  );
};

export default Blog;
