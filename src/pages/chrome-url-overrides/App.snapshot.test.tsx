import { render } from "@testing-library/react";
import { expect, it } from "vite-plus/test";

import App from "./App";

it("renders the chrome-url-overrides snapshot", () => {
  const { asFragment } = render(<App />);
  expect(asFragment()).toMatchSnapshot();
});
