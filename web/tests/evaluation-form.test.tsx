// @vitest-environment jsdom

import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { EvaluationForm } from "@/components/EvaluationForm";

describe("EvaluationForm", () => {
  beforeEach(() => {
    vi.unstubAllGlobals();
  });

  it("renders and shows validation messages for required fields", async () => {
    render(<EvaluationForm />);

    expect(
      screen.getByRole("button", { name: /pass to student for review/i }),
    ).toBeInTheDocument();

    fireEvent.click(
      screen.getByRole("button", { name: /pass to student for review/i }),
    );

    await waitFor(() => {
      expect(screen.getByText(/date of evaluation is required/i)).toBeInTheDocument();
      expect(screen.getByText(/a valid student email is required/i)).toBeInTheDocument();
      expect(screen.getByText(/student last name is required/i)).toBeInTheDocument();
      expect(screen.getByText(/student first name is required/i)).toBeInTheDocument();
      expect(screen.getByText(/faculty comments are required/i)).toBeInTheDocument();
    });
  });
});
