import { render, screen } from "@testing-library/react";
import Blog from "./Blog";
import userEvent from "@testing-library/user-event";
import { expect, vi } from "vitest";

describe("<Blog /> component", () => {
  // test("initially render title and author and doesn't render url or likes", () => {
  //   const blog = {
  //     title: "title for test",
  //     author: "john doe",
  //     url: "https://www.test.com",
  //     likes: 0,
  //   };

  //   render(<Blog blog={blog} />);
  //   const title = screen.getByText("title for test", { exact: false });
  //   const author = screen.getByText("john doe", { exact: false });
  //   const url = screen.queryByText("https://www.test.com");
  //   const likes = screen.queryByText("likes", { exact: false });
  //   expect(title).toBeDefined();
  //   expect(author).toBeDefined();
  //   expect(url).toBeNull();
  //   expect(likes).toBeNull();
  // });

  // test("url and likes shown after show button clicked", async () => {
  //   const blog = {
  //     title: "title for test",
  //     author: "john doe",
  //     url: "https://www.test.com",
  //     likes: 0,
  //   };

  //   render(<Blog blog={blog} />);
  //   const urlBeforeClicked = screen.queryByText("https://www.test.com");
  //   const likesBeforeClicked = screen.queryByText("likes", { exact: false });
  //   expect(urlBeforeClicked).toBeNull();
  //   expect(likesBeforeClicked).toBeNull();

  //   const user = userEvent.setup();
  //   const button = screen.getByText("show");
  //   await user.click(button);

  //   const urlAfterClicked = screen.queryByText("https://www.test.com");
  //   const likesAfterClicked = screen.queryByText("likes", { exact: false });
  //   expect(urlAfterClicked).not.toBeNull();
  //   expect(likesAfterClicked).not.toBeNull();
  // });

  // test("if the like button clicked twice => the event handler called twice", async () => {
  //   const blog = {
  //     title: "title for test",
  //     author: "john doe",
  //     url: "https://www.test.com",
  //     likes: 0,
  //   };
  //   const mockHandler = vi.fn();
  //   render(<Blog blog={blog} onIncreaseLikes={mockHandler} />);
  //   const user = userEvent.setup();
  //   const showBtn = screen.getByText("show");
  //   await user.click(showBtn);
  //   const likeBtn = screen.getByText("like");
  //   await user.click(likeBtn);
  //   await user.click(likeBtn);
  //   expect(mockHandler.mock.calls).toHaveLength(2);
  // });

  test("blog information and the number of likes are displayed to unauthenticated users, buttons are not displayed", () => {
    const blog = {
      title: "title for test",
      author: "john doe",
      url: "https://www.test.com",
      likes: 0,
    };

    render(<Blog blog={blog} />);
    const title = screen.getByText("title for test", { exact: false });
    const author = screen.getByText("john doe", { exact: false });
    const url = screen.getByText("https://www.test.com");
    const likes = screen.getByText("likes", { exact: false });
    const buttons = screen.queryAllByRole("button");
    expect(title).toBeDefined();
    expect(author).toBeDefined();
    expect(url).toBeDefined();
    expect(likes).toBeDefined();
    expect(buttons).toHaveLength(0);
  });

  test("authenticated users who are not the blog’s creator are shown only the like button", () => {
    const blog = {
      title: "title for test",
      author: "john doe",
      url: "https://www.test.com",
      likes: 0,
      user: {
        username: "mayar",
      },
    };

    const user = {
      username: "test",
    };

    render(<Blog blog={blog} user={user} />);
    const buttons = screen.queryAllByRole("button")
    const like = screen.getByText("like")
    const remove = screen.queryByText("remove")

    expect(buttons).toHaveLength(1)
    expect(like).toBeDefined()
    expect(remove).toBeNull()
  });

  test("the blog’s creator is also shown the delete button", () => {
    const blog = {
      title: "title for test",
      author: "john doe",
      url: "https://www.test.com",
      likes: 0,
      user: {
        username: "mayar",
      },
    };

    const user = {
      username: "mayar",
    };

    render(<Blog blog={blog} user={user} />);
    const buttons = screen.queryAllByRole("button")
    const like = screen.getByText("like")
    const remove = screen.getByText("remove")

    expect(buttons).toHaveLength(2)
    expect(like).toBeDefined()
    expect(remove).toBeDefined()
  });


});
