import { configureStore } from "@reduxjs/toolkit";
import cardSlice from "./slice/cardSlice";
import { useDispatch } from "react-redux";
export const store = configureStore({
    reducer: { cardSlice },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
export const useAppDispatch = () => useDispatch<AppDispatch>();
