import { render, screen } from "@testing-library/react";
import Blog from "./Blog";

test("<Blog /> component render title and author and doesn't render url or likes", () => {
  const blog = {
    title: "title for test",
    author: "john doe",
    url: "https://www.test.com",
    likes: 0,
  };

  render(<Blog blog={blog} />);
  const title = screen.getByText("title for test", { exact: false });
  const author = screen.getByText("john doe", { exact: false });
  const url = screen.queryByText("https://www.test.com")
  const likes = screen.queryByText("likes", {exact: false})
  expect(title).toBeDefined();
  expect(author).toBeDefined();
  expect(url).toBeNull();
  expect(likes).toBeNull();
});
