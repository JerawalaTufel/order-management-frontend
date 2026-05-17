import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import MenuCard from "@/components/MenuCard";
import { CartProvider } from "@/context/CartContext";

const mockItem = {
  id: "1",
  name: "Margherita Pizza",
  description: "Classic tomato sauce with fresh mozzarella and basil.",
  price: 12.99,
  category: "Pizza",
  image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400&q=80",
};

function Wrapper({ children }: { children: React.ReactNode }) {
  return <CartProvider>{children}</CartProvider>;
}

describe("MenuCard", () => {
  it("renders item name, description, and price", () => {
    render(<MenuCard item={mockItem} />, { wrapper: Wrapper });
    expect(screen.getByText("Margherita Pizza")).toBeInTheDocument();
    expect(screen.getByText("$12.99")).toBeInTheDocument();
    expect(screen.getByText(/Classic tomato sauce/i)).toBeInTheDocument();
  });

  it("shows Add to Cart button initially", () => {
    render(<MenuCard item={mockItem} />, { wrapper: Wrapper });
    expect(screen.getByRole("button", { name: /add to cart/i })).toBeInTheDocument();
  });

  it("shows quantity controls after adding to cart", () => {
    render(<MenuCard item={mockItem} />, { wrapper: Wrapper });
    fireEvent.click(screen.getByRole("button", { name: /add to cart/i }));
    expect(screen.queryByRole("button", { name: /add to cart/i })).not.toBeInTheDocument();
    expect(screen.getByText("1")).toBeInTheDocument();
  });

  it("increments quantity", () => {
    render(<MenuCard item={mockItem} />, { wrapper: Wrapper });
    fireEvent.click(screen.getByRole("button", { name: /add to cart/i }));
    fireEvent.click(screen.getByRole("button", { name: "+" }));
    expect(screen.getByText("2")).toBeInTheDocument();
  });

  it("decrements quantity and removes item when quantity reaches 0", () => {
    render(<MenuCard item={mockItem} />, { wrapper: Wrapper });
    fireEvent.click(screen.getByRole("button", { name: /add to cart/i }));
    fireEvent.click(screen.getByRole("button", { name: "−" }));
    expect(screen.getByRole("button", { name: /add to cart/i })).toBeInTheDocument();
  });
});
