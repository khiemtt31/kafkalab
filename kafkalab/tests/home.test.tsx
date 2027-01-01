import { fireEvent, render } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import HomePage from "@/app/page";

describe("HomePage", () => {
  it("renders only the decorative WebGL canvas with no text", () => {
    const getContextSpy = vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(null);
    const { container } = render(<HomePage />);
    const canvas = container.querySelector("canvas[aria-hidden='true']");
    expect(canvas).toBeInTheDocument();
    expect(container.textContent).toBe("");
    expect(container.querySelectorAll("button, a, h1, h2, p, header")).toHaveLength(0);
    getContextSpy.mockRestore();
  });

  it("initializes WebGL uniforms, reacts to pointer motion, and disposes cleanly", () => {
    const gl = {
      VERTEX_SHADER: 0x8b31,
      FRAGMENT_SHADER: 0x8b30,
      COMPILE_STATUS: 0x8b81,
      LINK_STATUS: 0x8b82,
      ARRAY_BUFFER: 0x8892,
      STATIC_DRAW: 0x88e4,
      FLOAT: 0x1406,
      TRIANGLES: 0x0004,
      createShader: vi.fn(() => ({})),
      shaderSource: vi.fn(),
      compileShader: vi.fn(),
      getShaderParameter: vi.fn(() => true),
      deleteShader: vi.fn(),
      createProgram: vi.fn(() => ({})),
      attachShader: vi.fn(),
      linkProgram: vi.fn(),
      getProgramParameter: vi.fn(() => true),
      deleteProgram: vi.fn(),
      createBuffer: vi.fn(() => ({})),
      bindBuffer: vi.fn(),
      bufferData: vi.fn(),
      deleteBuffer: vi.fn(),
      getAttribLocation: vi.fn(() => 0),
      enableVertexAttribArray: vi.fn(),
      vertexAttribPointer: vi.fn(),
      getUniformLocation: vi.fn((_p: unknown, name: string) => ({ name })),
      viewport: vi.fn(),
      useProgram: vi.fn(),
      uniform1f: vi.fn(),
      uniform2f: vi.fn(),
      drawArrays: vi.fn(),
      isContextLost: vi.fn(() => false),
    };

    const getContextSpy = vi
      .spyOn(HTMLCanvasElement.prototype, "getContext")
      .mockReturnValue(gl as unknown as RenderingContext);

    const { unmount } = render(<HomePage />);
    expect(gl.compileShader).toHaveBeenCalledTimes(2);
    expect(gl.linkProgram).toHaveBeenCalledTimes(1);
    expect(gl.drawArrays).toHaveBeenCalled();

    fireEvent.pointerMove(window, { clientX: 320, clientY: 180 });
    fireEvent.pointerLeave(document.documentElement);

    unmount();
    expect(gl.deleteBuffer).toHaveBeenCalledTimes(1);
    expect(gl.deleteProgram).toHaveBeenCalledTimes(1);
    getContextSpy.mockRestore();
  });
});
