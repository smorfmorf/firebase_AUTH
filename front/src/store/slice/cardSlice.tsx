import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";
import axios from "axios";
import { RootState } from "../store";

interface SearchParams {
    category?: string;
    sortBy?: string;
    title?: string;
}

// Эффект
export const fetchCard = createAsyncThunk<Card[], SearchParams>("Card/fetch_Card", async (params, thunkAPI) => {
    const { category, sortBy, title } = params;

    const response = await axios.get(`https://09e68224277db270.mokky.dev/items_Narko?${category}`, {
        params: {
            sortBy,
            title,
        },
    });
    return response.data;
});

export interface Card {
    category: number;
    id: number;
    title: string;
    price: number;
    imageUrl: string;
}
enum Status {
    LOADING = "loding",
    SUCCESS = "success",
    ERROR = "error",
}

interface CardState {
    items: Card[];
    loading: Status;
    categoryId: number;
    searchValue: string;
}

const initialState: CardState = {
    items: [],
    loading: Status.LOADING,

    categoryId: 0,
    searchValue: "",
};

const cardSlice = createSlice({
    name: "card",
    initialState,
    reducers: {
        setCategory(state, action: PayloadAction<number>) {
            state.categoryId = action.payload;
        },
        setSearchValue(state, action: PayloadAction<string>) {
            state.searchValue = action.payload;
        },
    },
    extraReducers: (builder) => {
        builder.addCase(fetchCard.fulfilled, (state, action) => {
            state.items = action.payload;
            console.log(state.items);
            state.loading = Status.SUCCESS;
        });
    },
});

export const selectorCard = (state: RootState) => state.cardSlice;

export const { setCategory, setSearchValue } = cardSlice.actions;
export default cardSlice.reducer;
