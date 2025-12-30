import { useDispatch, useSelector } from "react-redux";
import { addItem, removeItem, clearCart } from "../store/cartSlice";
import { selectCartTax } from "../store/cartSelectors";

export default function Cart() {
  const dispatch = useDispatch();
  const items = useSelector(state => state.cart.items);
  const total = useSelector(state => state.cart.totalAmount);
  const tax = useSelector(selectCartTax);

  return (
    <div>
      <h2>Exercise 1.2 - Shopping Cart</h2>

      <button
        onClick={() =>
          dispatch(addItem({ id: 1, name: "Apple", price: 10 }))
        }
      >
        Add Apple
      </button>

      <button onClick={() => dispatch(removeItem(1))}>
        Remove Apple
      </button>

      <button onClick={() => dispatch(clearCart())}>
        Clear Cart
      </button>

      <ul>
        {items.map(item => (
          <li key={item.id}>
            {item.name} x {item.quantity}
          </li>
        ))}
      </ul>

      <p>Total: ${total}</p>
      <p>Tax (10%): ${tax}</p>
    </div>
  );
}
