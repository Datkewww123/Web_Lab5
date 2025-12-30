import { createSelector } from "@reduxjs/toolkit";

export const selectCartTotal = state => state.cart.totalAmount;

export const selectCartTax = createSelector(
    [selectCartTotal],
    (total) => total * 0.1
);