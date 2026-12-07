import { render, screen } from "@testing-library/react";
import Blog from "./Blog";
import userEvent from "@testing-library/user-event";

describe("<Blog /> component", () => {

  test("initially render title and author and doesn't render url or likes", () => {
    const blog = {
      title: "title for test",
      author: "john doe",
      url: "https://www.test.com",
      likes: 0,
    };

    render(<Blog blog={blog} />);
    const title = screen.getByText("title for test", { exact: false });
    const author = screen.getByText("john doe", { exact: false });
    const url = screen.queryByText("https://www.test.com");
    const likes = screen.queryByText("likes", { exact: false });
    expect(title).toBeDefined();
    expect(author).toBeDefined();
    expect(url).toBeNull();
    expect(likes).toBeNull();
  });


  test("url and likes shown after show button clicked", async ()=> {
     const blog = {
      title: "title for test",
      author: "john doe",
      url: "https://www.test.com",
      likes: 0,
    };

    render(<Blog blog={blog} />);
    const urlBeforeClicked = screen.queryByText("https://www.test.com");
    const likesBeforeClicked = screen.queryByText("likes", { exact: false });
    expect(urlBeforeClicked).toBeNull();
    expect(likesBeforeClicked).toBeNull();

    const user = userEvent.setup()
    const button = screen.getByText("show")
    await user.click(button)

     const urlAfterClicked = screen.queryByText("https://www.test.com");
    const likesAfterClicked = screen.queryByText("likes", { exact: false });
    expect(urlAfterClicked).not.toBeNull();
    expect(likesAfterClicked).not.toBeNull();
  })
});
