import { configureStore } from "@reduxjs/toolkit";
import counterReducer from "../slices/counterSlice";

const store = configureStore({
  reducer: {
    counte: counterReducer,
  },
});
export default store;