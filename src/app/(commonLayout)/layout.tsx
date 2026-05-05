
import { Footer } from "@/shared/Footer";
import { Navigation } from "@/shared/Navbar";
import { Metadata } from "next";


export const metadata: Metadata = {
  title: 'car repair - Home',
  description: 'Welcome to our car repair service. We offer a wide range of services to keep your vehicle running smoothly.',
};

const CommonLayout = ({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) => {
    return (
        <>
        <Navigation/>
           {children} 
           <Footer/>
        </>
    );
};

export default CommonLayout;