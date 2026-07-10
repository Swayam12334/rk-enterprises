import Navbar from "./Navbar";
import Footer from "../sections/Footer/Footer";

type PageLayoutProps = {
  children: React.ReactNode;
};

function PageLayout({ children }: PageLayoutProps) {
  return (
    <main className="min-h-screen bg-white text-slate-900">
      <Navbar />

      {children}

      <Footer />
    </main>
  );
}

export default PageLayout;