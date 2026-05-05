import RegisterForm from "@/components/ui/RegisterForm/RegisterForm";
import Link from "next/link";

const RegisterPage = () => {
    return (
         <div className="min-h-screen flex items-center bg-[#F54927]/13 justify-center px-4 py-12">
      <div className="relative flex w-full max-w-6xl gap-12 items-center">
        {/* Left side - Login Form */}
        <div className="flex-1 flex justify-center">
          <div className="w-full max-w-md bg-[#F54927]/5 rounded-2xl shadow-lg p-8">
            <div className="mb-8">
              <Link href="/" className="text-sm font-medium text-red-500 mb-2">
                Car Repairing || Home
              </Link>
              <h1 className="text-3xl font-bold text-foreground">Register</h1>
            </div>
            {/* form section */}
            <RegisterForm />
            {/* Sign Up Link */}
            <div className="mt-6 text-center text-sm text-gray-600">
              Don&apos;t have an account yet?{" "}
              <Link
                href="/login"
                className="font-semibold text-blue-600 hover:underline"
              >
                Login
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
    );
};

export default RegisterPage;