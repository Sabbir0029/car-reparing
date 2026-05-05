/* eslint-disable @typescript-eslint/no-explicit-any */
"use server";

import z from "zod";
import { loginUser } from "./loginUser";

// Validation schema for user registration using Zod
const registerValidationZodSchema = z.object({
  name: z
    .string({
      message: "Name is required",
    })
    .min(2, {
      error: "Name must be at least 2 characters long",
    })
    .max(100, {
      error: "Name must be at most 100 characters long",
    }),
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
  address: z
    .string({
      message: "Address is required",
    })
    .min(5, { error: "Address must be at least 5 characters long" }),
  phone: z
    .string({
      message: "Phone is required",
    })
    .min(11, {
      error:
        " Phone must be at least 11 characters long (including country code)",
    }),
});

export const registerUser = async (
  _currentState: any,
  formData: any,
): Promise<any> => {
  try {
    // Extract user data from formData
    const userData = {
      name: formData.get("name"),
      email: formData.get("email"),
      password: formData.get("password"),
      address: formData.get("address"),
      phone: formData.get("phone"),
    };

    console.log(userData);

    // Validate the extracted data using Zod schema
    const validatedFields = registerValidationZodSchema.safeParse(userData);

    if (!validatedFields.success) {
      return {
        success: false,
        errors: validatedFields.error.issues.map((issue) => {
          return {
            field: issue.path[0],
            message: issue.message,
          };
        }),
      };
    }

    // Send registration request to the backend API
    const response = await fetch("http://localhost:5000/api/v1/user/register", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(userData),
    });
    const result = await response.json();

    // If registration is successful, automatically log in the user
    if (result.success) {
      await loginUser(_currentState, formData);
    }

    return result;
  } catch (error: any) {
    if (error?.digest?.startsWith("NEXT_REDIRECT")) {
      throw error;
    }
    console.error("Error registering user:", error);
    throw new Error("Failed to register user");
  }
};
