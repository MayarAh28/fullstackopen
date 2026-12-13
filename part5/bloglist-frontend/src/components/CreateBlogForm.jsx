import { Button, TextField } from "@mui/material";
import { useState } from "react";

const CreateBlogForm = ({ onCreateBlog }) => {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [url, setUrl] = useState("");

  const addBlog = (event) => {
    event.preventDefault();

    onCreateBlog({
      title,
      author,
      url,
    });

    setTitle("");
    setAuthor("");
    setUrl("");
  };

  return (
    <div>
      <h2>create new</h2>
      <form onSubmit={addBlog}>
        <div>
          <div>
            <TextField
              label="title"
              value={title}
              variant="outlined"
              size="small"
              sx={{ mb: 1 }}
              onChange={({ target }) => setTitle(target.value)}
            />
          </div>
        </div>
        <div>
          <TextField
              label="author"
              value={author}
              variant="outlined"
              size="small"
              sx={{ mb: 1 }}
              onChange={({ target }) => setAuthor(target.value)}
            />
        </div>
        <div>
          <TextField
              label="url"
              value={url}
              variant="outlined"
              size="small"
              sx={{ mb: 1 }}
              onChange={({ target }) => setUrl(target.value)}
            />
        </div>
        <Button type="submit" variant="contained">
          create
        </Button>
      </form>
    </div>
  );
};

export default CreateBlogForm;
