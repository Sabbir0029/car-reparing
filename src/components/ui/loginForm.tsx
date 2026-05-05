/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import { loginUser } from "@/services/auth/loginUser";
import { Button } from "./button";
import { Field, FieldDescription, FieldGroup, FieldLabel } from "./field";
import { Input } from "./input";
import { useActionState } from "react";

const LoginForm = () => {
  const [state, formAction, isPending] = useActionState(loginUser, null);

  const getFieldError = (fieldName: string) => {
    if (state && state.errors) {
      const error = state.errors.find((err: any) => err.field === fieldName);
      return error.message;
    } else {
      return null;
    }
  };
  return (
    <div>
      <form action={formAction}>
        <FieldGroup>
          <Field>
            <FieldLabel htmlFor="email">Email</FieldLabel>
            <Input
              id="email"
              name="email"
              className="bg-white border border-red-300 hover:border-red-500"
              type="text"
              placeholder="Enter your email"
            />
            {getFieldError("email") && (
              <FieldDescription className="text-red-600">
                {getFieldError("email")}
              </FieldDescription>
            )}
          </Field>
          <Field>
            <FieldLabel htmlFor="password">Password</FieldLabel>
            <FieldDescription>
              Must be at least 8 characters long.
            </FieldDescription>
            <Input
              id="password"
              name="password"
              className="bg-white border border-red-300 hover:border-red-500"
              type="password"
              placeholder="Enter your password"
            />
            {getFieldError("password") && (
              <FieldDescription className="text-red-600">
                {getFieldError("password")}
              </FieldDescription>
            )}
          </Field>
        </FieldGroup>

        <Button
          className="w-full mt-6 bg-red-500 cursor-pointer hover:bg-red-600 text-white font-semibold py-2 px-4 rounded-lg"
          type="submit"
          disabled={isPending}
        >
          login
        </Button>
      </form>
    </div>
  );
};

export default LoginForm;
