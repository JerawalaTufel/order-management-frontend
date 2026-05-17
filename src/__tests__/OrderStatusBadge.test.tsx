import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import OrderStatusBadge from "@/components/OrderStatusBadge";

describe("OrderStatusBadge", () => {
  const statuses = ["Order Received", "Preparing", "Out for Delivery", "Delivered"];

  statuses.forEach((status) => {
    it(`renders correctly for status: ${status}`, () => {
      render(<OrderStatusBadge status={status} />);
      // The status text appears in both the badge pill and the stepper label
      const elements = screen.getAllByText(status);
      expect(elements.length).toBeGreaterThanOrEqual(1);
      elements.forEach((el) => expect(el).toBeInTheDocument());
    });
  });

  it("renders all four steps in the stepper", () => {
    render(<OrderStatusBadge status="Preparing" />);
    expect(screen.getAllByText("Order Received").length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText("Preparing").length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText("Out for Delivery").length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText("Delivered").length).toBeGreaterThanOrEqual(1);
  });

  it("badge shows the current status label", () => {
    render(<OrderStatusBadge status="Out for Delivery" />);
    const badge = screen.getAllByText("Out for Delivery")[0];
    expect(badge).toBeInTheDocument();
  });
});
