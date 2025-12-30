import { render, screen } from "@testing-library/react";
import ErrorBoundary from "../ErrorBoundary";
import Bomb from '../Boom';

test("renders fallback UI when child throws error", () => {
  const spy = vi.spyOn(console, "error").mockImplementation(() => {});

  render(
    <ErrorBoundary>
      <Bomb />
    </ErrorBoundary>
  );

  expect(
    screen.getByText(/something went wrong/i)
  ).toBeInTheDocument();

  spy.mockRestore();
});
