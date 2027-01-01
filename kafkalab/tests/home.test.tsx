import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import HomePage from "@/app/page";

describe("HomePage", () => {
  it("renders an empty UI with no text", () => {
    const { container } = render(<HomePage />);
    expect(container).toBeEmptyDOMElement();
    expect(container.textContent).toBe("");
  });
});
