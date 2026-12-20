import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import HomePage from "@/app/page";

describe("HomePage", () => {
  it("renders the header bar, single KafkaLab title, and flowfield canvas", () => {
    const { container } = render(<HomePage />);

    expect(screen.getByRole("banner")).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 1, name: "KafkaLab" })).toBeInTheDocument();
    expect(container.querySelector("canvas[aria-hidden='true']")).toBeInTheDocument();
  });
});
