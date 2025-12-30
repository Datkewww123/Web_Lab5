import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import LoginForm from "../LoginForm";

test("shows success message after submitting form", async () => {
  // Arrange
  const mockLogin = vi.fn().mockResolvedValue({});

  render(<LoginForm login={mockLogin} />);

  // Act
  await userEvent.type(
    screen.getByLabelText(/email/i),
    "23520256@gmail.com"
  );

  await userEvent.type(
    screen.getByLabelText(/password/i),
    "123456"
  );

  await userEvent.click(
    screen.getByRole("button", { name: /submit/i })
  );

  // Assert
  expect(
    await screen.findByText(/welcome back/i)
  ).toBeInTheDocument();
});
