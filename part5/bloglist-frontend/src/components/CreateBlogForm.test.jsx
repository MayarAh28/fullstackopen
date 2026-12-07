import { render, screen } from "@testing-library/react";
import { vi } from "vitest";
import CreateBlogForm from "./CreateBlogForm";
import userEvent from "@testing-library/user-event";

test("the form calls the event handler that recives with the right details", async () => {
  const createBlog = vi.fn();
  render(<CreateBlogForm onCreateBlog={createBlog} />);

  const user = userEvent.setup();

  const titleInput = screen.getByPlaceholderText("title");
  const authorInput = screen.getByPlaceholderText("author");
  const urlInput = screen.getByPlaceholderText("url");
  const submitButton = screen.getByText("create");

  await user.type(titleInput, "title for test");
  await user.type(authorInput, "john doe");
  await user.type(urlInput, "url for blog");
  await user.click(submitButton);

  expect(createBlog.mock.calls).toHaveLength(1);
  expect(createBlog.mock.calls[0][0]).toStrictEqual({
    title: "title for test",
    author: "john doe",
    url: "url for blog",
  });
});
