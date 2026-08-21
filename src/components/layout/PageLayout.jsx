import Navbar from "./Navbar";

function PageLayout({ children }) {
  return (
    <div className="min-h-screen bg-white text-zinc-950 transition-colors duration-300 dark:bg-zinc-950 dark:text-white">
      <Navbar />

      <main>{children}</main>
    </div>
  );
}

export default PageLayout;