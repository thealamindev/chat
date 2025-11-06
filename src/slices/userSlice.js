import { createSlice } from "@reduxjs/toolkit";
// import auth from "@/firebase/configFirebase";
import { getAuth, onAuthStateChanged } from "firebase/auth";
export const userSlice = createSlice({

  name: "user",

  initialState: {

    value: getAuth.currentUser,
  },
  reducers: {
    userLoginInfo: (state, action) => {
      state.value = action.payload;
    },
  },
});
export const { userLoginInfo } = userSlice.actions;

export default userSlice.reducer;
