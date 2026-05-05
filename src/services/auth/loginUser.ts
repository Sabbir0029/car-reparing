/* eslint-disable @typescript-eslint/no-explicit-any */
"use server";

import { redirect } from "next/navigation";
import z from "zod";
import { setCookie } from "./tokenHandlers";
import { parse } from "cookie";

const loginValidationZodSchema = z.object({
  email: z.email({
    message: "Email is required",
  }),
  password: z
    .string("Password is required")
    .min(8, {
      error: "Password is required and must be at least 8 characters long",
    })
    .max(100, {
      error: "Password must be at most 100 characters long",
    }),
});

const parseSetCookieHeader = (header: string) => {
  return header
    .split(/\r?\n|,\s*(?=[^;]+=)/)
    .filter(Boolean)
    .map((cookie) => parse(cookie));
};

const decodeBase64Url = (input: string) => {
  let base64 = input.replace(/-/g, "+").replace(/_/g, "/");
  const pad = base64.length % 4;
  if (pad === 2) base64 += "==";
  if (pad === 3) base64 += "=";
  if (typeof atob !== "undefined") {
    return atob(base64);
  }
  return Buffer.from(base64, "base64").toString("utf-8");
};

const decodeJwtPayload = <T = any>(token: string): T | null => {
  try {
    const [, payload] = token.split(".");
    if (!payload) return null;
    const decoded = decodeBase64Url(payload);
    return JSON.parse(decoded) as T;
  } catch {
    return null;
  }
};

const getRoleFromToken = (token: string): string | null => {
  const payload = decodeJwtPayload<Record<string, any>>(token);
  if (!payload) return null;

  if (typeof payload.role === "string") return payload.role;
  if (Array.isArray(payload.roles) && payload.roles.length > 0)
    return payload.roles[0];
  if (payload.user?.role) return payload.user.role;

  return null;
};

export const loginUser = async (
  _currentState: any,
  formData: any,
): Promise<any> => {
  try {
    const userData = {
      email: formData.get("email"),
      password: formData.get("password"),
    };

    const validatedFields = loginValidationZodSchema.safeParse(userData);

    if (!validatedFields.success) {
      return {
        success: false,
        errors: validatedFields.error.issues.map((issue) => ({
          field: issue.path[0],
          message: issue.message,
        })),
      };
    }

    const response = await fetch("http://localhost:5000/api/v1/auth/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(userData),
    });

    const result = await response.json();

    if (!result.success) {
      return {
        success: false,
        message: result.message || "Login failed",
      };
    }

    let accessToken: string | null = null;
    let refreshToken: string | null = null;
    let userRole: string | null = null;

    if (result.accessToken) {
      accessToken = result.accessToken;
    }

    if (result.refreshToken) {
      refreshToken = result.refreshToken;
    }

    if (result.user?.role) {
      userRole = result.user.role;
    }

    const setCookieHeader = response.headers.get("set-cookie");
    if (setCookieHeader) {
      const parsedCookies = parseSetCookieHeader(setCookieHeader);
      parsedCookies.forEach((parsedCookie) => {
        if (parsedCookie.accessToken) {
          accessToken = parsedCookie.accessToken;
        }
        if (parsedCookie.refreshToken) {
          refreshToken = parsedCookie.refreshToken;
        }
      });
    }

    if (accessToken && !userRole) {
      userRole = getRoleFromToken(accessToken);
    }

    if (accessToken) {
      await setCookie("accessToken", accessToken, {
        path: "/",
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
      });
    }

    if (refreshToken) {
      await setCookie("refreshToken", refreshToken, {
        path: "/",
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
      });
    }

    if (userRole) {
      await setCookie("userRole", userRole, {
        path: "/",
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
        maxAge: 60 * 60 * 24,
      });
    }

    await setCookie("isLoggedIn", "true", {
      path: "/",
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: 60 * 60 * 24,
    });

    redirect("/");
  } catch (error: any) {
    if (error?.digest?.startsWith("NEXT_REDIRECT")) {
      throw error;
    }
    console.error("Error logging in user:", error);
    throw new Error("Failed to login user");
  }
};
