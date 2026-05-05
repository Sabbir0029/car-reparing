/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import { useActionState } from "react";
import { Button } from "../button";
import { Field, FieldDescription, FieldGroup, FieldLabel } from "../field";
import { Input } from "../input";
import { registerUser } from "@/services/auth/registerUser";

const RegisterForm = () => {
  const [state, formAction, isPending] = useActionState(registerUser, null);

  const getFieldError = (fieldName: string) => {
    if (state && state.errors) {
      const error = state.errors.find((err: any) => err.field === fieldName);
      return error ? error.message : null;
    } else {
      return null;
    }
  };
  return (
    <div>
      <form action={formAction}>
        <FieldGroup>
          {/* name */}
          <Field>
            <FieldLabel htmlFor="name">Name</FieldLabel>
            <Input
              id="name"
              name="name"
              className="bg-white border border-red-300 hover:border-red-500"
              type="text"
              placeholder="Enter your name"
            />
            {getFieldError("name") && (
              <FieldDescription className="text-red-600">
                {getFieldError("name")}
              </FieldDescription>
            )}
          </Field>
          {/* email */}
          <Field>
            <FieldLabel htmlFor="email">Email</FieldLabel>
            <Input
              id="email"
              name="email"
              className="bg-white border border-red-300 hover:border-red-500"
              type="email"
              placeholder="Enter your email"
            />
            {getFieldError("email") && (
              <FieldDescription className="text-red-600">
                {getFieldError("email")}
              </FieldDescription>
            )}
          </Field>
          {/* phone and address */}
          <div className="grid grid-cols-2 gap-4">
            <Field>
              <FieldLabel htmlFor="phone">Phone</FieldLabel>
              <Input
                id="phone"
                type="text"
                name="phone"
                className="bg-white border border-red-300 hover:border-red-500"
                placeholder="country code (+8801)"
              />
              {getFieldError("phone") && (
                <FieldDescription className="text-red-600">
                  {getFieldError("phone")}
                </FieldDescription>
              )}
            </Field>
            <Field>
              <FieldLabel htmlFor="address">Address</FieldLabel>
              <Input
                id="address"
                type="text"
                name="address"
                className="bg-white border border-red-300 hover:border-red-500"
                placeholder="enter your address"
              />
              {getFieldError("address") && (
                <FieldDescription className="text-red-600">
                  {getFieldError("address")}
                </FieldDescription>
              )}
            </Field>
          </div>
          {/* password */}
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
          {isPending ? "Creating Account..." : "Create Account"}
        </Button>
      </form>
    </div>
  );
};

export default RegisterForm;
