import {createSlice, PayloadAction} from "@reduxjs/toolkit"


interface AuthState{
  token: string | null;
  isAuthenticated: boolean;
}

const loadToken = () : AuthState  => {
  const token = localStorage.getItem("token");
  return token ? {token, isAuthenticated: true} : {token: null, isAuthenticated: false};
}


const initialState : AuthState = loadToken();

const authSlice = createSlice({
  name: "authentication",
  initialState,
  reducers:{
    login: (state, action: PayloadAction<{authtoken: string}>) =>{
      state.token = action.payload.authtoken;
      state.isAuthenticated = true;
      localStorage.setItem("token", action.payload.authtoken);
    },
    logout:(state) => {
      state.token = null;
      state.isAuthenticated = false;
      localStorage.removeItem("token");
    }
  }
})

export const {login, logout} = authSlice.actions;
export default authSlice.reducer;