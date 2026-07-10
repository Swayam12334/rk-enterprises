import Navbar from "./Navbar";

type PageLayoutProps = {
  children: React.ReactNode;
};

function PageLayout({ children }: PageLayoutProps) {
  return (
    <main className="min-h-screen bg-white text-slate-900">
      <Navbar />
      {children}
    </main>
  );
}

export default PageLayout;