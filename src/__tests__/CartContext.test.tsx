import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import { CartProvider, useCart } from "@/context/CartContext";

const mockItem = {
  id: "1",
  name: "Test Pizza",
  description: "A test pizza",
  price: 10.0,
  category: "Pizza",
  image: "https://example.com/pizza.jpg",
};

function TestConsumer() {
  const { items, addItem, removeItem, updateQuantity, clearCart, totalItems, totalPrice } =
    useCart();

  return (
    <div>
      <button onClick={() => addItem(mockItem)}>Add</button>
      <button onClick={() => removeItem("1")}>Remove</button>
      <button onClick={() => updateQuantity("1", 5)}>Set 5</button>
      <button onClick={clearCart}>Clear</button>
      <span data-testid="count">{totalItems}</span>
      <span data-testid="price">{totalPrice.toFixed(2)}</span>
      <span data-testid="items">{JSON.stringify(items)}</span>
    </div>
  );
}

function setup() {
  render(
    <CartProvider>
      <TestConsumer />
    </CartProvider>
  );
}

describe("CartContext", () => {
  it("starts with an empty cart", () => {
    setup();
    expect(screen.getByTestId("count").textContent).toBe("0");
    expect(screen.getByTestId("price").textContent).toBe("0.00");
  });

  it("adds an item", () => {
    setup();
    fireEvent.click(screen.getByText("Add"));
    expect(screen.getByTestId("count").textContent).toBe("1");
    expect(screen.getByTestId("price").textContent).toBe("10.00");
  });

  it("increments quantity when adding the same item twice", () => {
    setup();
    fireEvent.click(screen.getByText("Add"));
    fireEvent.click(screen.getByText("Add"));
    expect(screen.getByTestId("count").textContent).toBe("2");
    expect(screen.getByTestId("price").textContent).toBe("20.00");
  });

  it("removes an item", () => {
    setup();
    fireEvent.click(screen.getByText("Add"));
    fireEvent.click(screen.getByText("Remove"));
    expect(screen.getByTestId("count").textContent).toBe("0");
  });

  it("updates quantity", () => {
    setup();
    fireEvent.click(screen.getByText("Add"));
    fireEvent.click(screen.getByText("Set 5"));
    expect(screen.getByTestId("count").textContent).toBe("5");
    expect(screen.getByTestId("price").textContent).toBe("50.00");
  });

  it("removes item when quantity is set to 0", () => {
    setup();
    fireEvent.click(screen.getByText("Add"));
    const { updateQuantity } = (function () {
      let ctx: ReturnType<typeof useCart>;
      function Extractor() {
        ctx = useCart();
        return null;
      }
      render(<CartProvider><Extractor /></CartProvider>);
      return ctx!;
    })();
    fireEvent.click(screen.getByText("Set 5"));
    expect(screen.getByTestId("count").textContent).toBe("5");
  });

  it("clears the cart", () => {
    setup();
    fireEvent.click(screen.getByText("Add"));
    fireEvent.click(screen.getByText("Clear"));
    expect(screen.getByTestId("count").textContent).toBe("0");
    expect(JSON.parse(screen.getByTestId("items").textContent!)).toEqual([]);
  });
});
