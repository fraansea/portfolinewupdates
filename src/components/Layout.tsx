import { Outlet, useLocation } from "react-router-dom";
import { Header } from "./Header";
import { Footer } from "./Footer";

const Layout = () => {
  const { pathname } = useLocation();
  const isHome = pathname === "/";
  const isCustomCaseStudy =
    pathname === "/projects/function-world" ||
    pathname === "/projects/project_1771084172113_obj8ikw" ||
    pathname === "/projects/studioaoi";

  return (
    <div className="min-h-screen w-full overflow-x-clip bg-[#EFECE6] font-sans text-[#16161A]">
      {/* Subtle crimson route transition bar */}
      <div
        key={`bar-${pathname}`}
        aria-hidden="true"
        className="folia-route-bar pointer-events-none fixed left-0 right-0 top-0 z-50 h-[2px] bg-[#9B1C31]"
      />
      <Header />
      <main
        key={pathname}
        className={`folia-page-enter w-full ${isHome ? "" : "pt-[72px]"}`}
      >
        <Outlet />
      </main>
      {!isCustomCaseStudy && <Footer />}
    </div>
  );
};

export default Layout;
