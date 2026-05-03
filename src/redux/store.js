import userReducer from "./slices/userSlice";
import counterReducer from "./slices/counterSlice";
import crudReducer from "./slices/crudSlice";
import { configureStore } from "@reduxjs/toolkit";

const store = configureStore({
  reducer: { counterReducer, userReducer, crudReducer },
});

export default store;
