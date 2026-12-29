import { Outlet, useLocation } from "react-router-dom";
import { Header } from "./Header";

const Layout = () => {
  const { pathname } = useLocation();
  const isHome = pathname === "/";

  return (
    <div className="min-h-screen w-full overflow-x-clip bg-[#F5F5F5] font-mono text-black">
      <Header />
      <main
        key={pathname}
        className={`w-full pt-[64px] md:pt-[76px] ${isHome ? "" : "zine-folder-in"}`}
      >
        <Outlet />
      </main>
    </div>
  );
};

export default Layout;
