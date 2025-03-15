
import axios from "axios";
import {SignUpUser, SignInUser} from "../types"

const api = axios.create({
  baseURL: import.meta.env.VITE_BACKEND_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})


export const createAccount = async (params: SignUpUser) => {
  return api.post("/signup", {user: params})
}

export const SignInAccount = async(params: SignInUser) => {
  return api.post("/login", {user: params})
}

