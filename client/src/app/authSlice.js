
import { createSlice } from "@reduxjs/toolkit";

const authInitState = {
  token: localStorage.getItem("token") || "",
  isUserLoggedIn: !!localStorage.getItem("token"),
  userName: localStorage.getItem("userName") || ""
};

const authSlice = createSlice({
  name: "auth",
  initialState: authInitState,
  reducers: {
    setToken: (state, action) => {
  const token = action.payload.token;
    console.log("🟢 token inside slice", token);

      if (!token) {
        console.warn("❌ לא התקבל טוקן, לא נשמר.");
        return;
      }
      console.log("✅ שומר token:", token);
      state.token = token;
      state.isUserLoggedIn = true;
      localStorage.setItem("token", token);
    },
    clearToken: (state) => {
      state.token = "";
      state.userName = "";
      state.isUserLoggedIn = false;
      localStorage.removeItem("token");
      localStorage.removeItem("userName");
    }
  }
});

export const { setToken, clearToken } = authSlice.actions;
export default authSlice.reducer;
