import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
    name: "cart",
    initialState: {
        items: [],
        totalAmount: 0
    },
    reducers: {
        addItem(state, action) {
            const item = action.payload;
            const existing = state.items.find(i => i.id === item.id);

            if (existing) {
                existing.quantity++;
            } else {
                state.items.push({...item, quantity: 1 });
            }

            state.totalAmount += item.price;
        },

        removeItem(state, action) {
            const id = action.payload;
            const item = state.items.find(i => i.id === id);
            if (!item) return;

            item.quantity--;
            state.totalAmount -= item.price;

            if (item.quantity === 0) {
                state.items = state.items.filter(i => i.id !== id);
            }
        },

        clearCart() {
            return { items: [], totalAmount: 0 };
        }
    }
});

export const { addItem, removeItem, clearCart } = cartSlice.actions;
export default cartSlice.reducer;