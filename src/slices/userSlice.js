import { createSlice } from "@reduxjs/toolkit";

export const userSlice = createSlice({
  name: "user",
  initialState: {
    value: localStorage.getItem("userLoginInfo")
      ? JSON.parse(localStorage.getItem("userLoginInfo"))
      : 0,
  },
  reducers: {
    userLoginInfo: (state, action) => {
      
       state.value = action.payload;
    },
  },
});
export const { userLoginInfo } = userSlice.actions;

export default userSlice.reducer;
