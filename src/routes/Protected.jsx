import { Navigate, Outlet } from "react-router-dom";
import { auth } from "../auth";

export default function Protected() {
  return auth.isLogged() ? <Outlet /> : <Navigate to="/login" replace />;
}