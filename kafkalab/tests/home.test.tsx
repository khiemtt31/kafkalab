import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import HomePage from "@/app/page";

describe("HomePage", () => {
  it("renders the dark header bar, single KafkaLab title, and flowfield canvas without subtitles", () => {
    const { container } = render(<HomePage />);

    const banner = screen.getByRole("banner");
    expect(banner).toBeInTheDocument();
    expect(banner).toHaveTextContent("KafkaLab");
    expect(screen.getByRole("heading", { level: 1, name: "KafkaLab" })).toBeInTheDocument();
    expect(screen.queryByText("Flowfield")).not.toBeInTheDocument();
    expect(container.querySelector("canvas[aria-hidden='true']")).toBeInTheDocument();
  });
});
