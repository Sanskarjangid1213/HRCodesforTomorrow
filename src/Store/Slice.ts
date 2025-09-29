import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import type { Post } from "./Servises/Api";

// Define state type
interface RemoveState {
  removeData: Post[];
}

// Initial state
const initialState: RemoveState = {
  removeData: [],
};

const handlerRemove = createSlice({
  name: "remove",
  initialState,
  reducers: {
    removeItem: (state, action: PayloadAction<number>) => {
      state.removeData = state.removeData.filter(
        (item) => item.id !== action.payload
      );
    },
  },
});

export const { removeItem } = handlerRemove.actions;
export default handlerRemove.reducer;
