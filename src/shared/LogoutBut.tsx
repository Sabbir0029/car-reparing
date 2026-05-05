"use client";

import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { logout } from "@/services/auth/logout";

const LogoutBut = () => {
  const router = useRouter();

  const handleLogout = async () => {
    await logout();
    router.push("/login?loggedOut=true");
    router.refresh(); // ✅ force UI update
  };
  return (
    <Button
      className={`hidden md:inline-block px-5  bg-[#AFFF00] text-[#121212] cursor-pointer rounded-full font-bold text-sm tracking-wide transition-colors`}
      onClick={handleLogout}
    >
      Logout
    </Button>
  );
};

export default LogoutBut;
