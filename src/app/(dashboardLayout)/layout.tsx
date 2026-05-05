import { DashboardNavbar } from "@/shared/DashboardNavbar";
import { Footer } from "@/shared/Footer";
import { Sidebar } from "@/shared/Sidebar";

const DashboardLayout = ({
  children,
}: Readonly<{ children: React.ReactNode }>) => {
  return (
    <>
      <DashboardNavbar />
      <div className="flex pt-16">
        <Sidebar />
        <main className="flex-1 md:ml-0">{children}</main>
      </div>
    </>
  );
};

export default DashboardLayout;
