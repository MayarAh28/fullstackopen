import { Button, Card, Link } from "@mui/material";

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

  const cardStyle = {
    padding: "10px",
    marginTop: "10px",
  };
  return (
    <Card className="blog" style={cardStyle}>
      <div>
        <h2>{blog.title}</h2>
        <p style={{ color: "gray" }}>{blog.author}</p>
        <div>
          <Link href={blog.url} style={{ display: "block" }}>
            {blog.url}
          </Link>
          <p style={{ color: "gray" }}>Added by {blog?.user?.name}</p>
          <span> {blog.likes} likes </span>
          {user && (
            <Button variant="outlined" onClick={handleLikeClick}>
              like
            </Button>
          )}
          {user && user?.username === blog?.user?.username && (
            <Button variant="outlined" color="error" onClick={handleDelete}>remove</Button>
          )}
        </div>
      </div>
    </Card>
  );
};

export default Blog;
