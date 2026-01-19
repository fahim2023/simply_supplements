import { createSlice } from "@reduxjs/toolkit";
const cartSlice = createSlice({
  name: "cart",
  initialState: {
    cartList: [],
    total: 0,
  },
  reducers: {
    add(state, actions) {
      // const updatedList = state.cartList.concat(actions.payload);
      // const total = state.total + actions.payload["RRP (£) inc VAT"];
      // return { ...state, total: total, cartList: updatedList };
      const newItem = { ...actions.payload, quantity: 1 };
      const existingItem = state.cartList.find(
        (item) => item["EAN number"] === newItem["EAN number"]
      );
      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        state.cartList.push(newItem);
      }
      state.total += newItem["RRP (£) inc VAT"];
    },
    remove(state, actions) {
      const updatedList = state.cartList.filter(
        (item) => item["EAN number"] !== actions.payload["EAN number"]
      );
      const total = state.total - actions.payload["RRP (£) inc VAT"];

      return { ...state, total: total, cartList: updatedList };
    },
    increment(state, actions) {
      const item = state.cartList.find(
        (item) => item["EAN number"] === actions.payload["EAN number"]
      );
      if (item) {
        item.quantity += 1;
        state.total += item["RRP (£) inc VAT"];
      }
    },
    decrement(state, actions) {
      const item = state.cartList.find(
        (item) => item["EAN number"] === actions.payload["EAN number"]
      );
      if (item) {
        if (item.quantity > 1) {
          item.quantity -= 1;
          state.total -= item["RRP (£) inc VAT"];
        } else {
          // If quantity is 1 → remove it
          state.cartList = state.cartList.filter(
            (i) => i["EAN number"] !== item["EAN number"]
          );
          state.total -= item["RRP (£) inc VAT"];
        }
      }
    },
  },
});
export const { add, remove, increment, decrement, total } = cartSlice.actions;
export const cartReducer = cartSlice.reducer;
