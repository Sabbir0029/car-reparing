"use server";

import { deleteCookie } from "./tokenHandlers";

export const logout = async () => {
  await deleteCookie("accessToken");
  await deleteCookie("refreshToken");
  await deleteCookie("userRole");
  await deleteCookie("isLoggedIn");
  return { success: true };
};
