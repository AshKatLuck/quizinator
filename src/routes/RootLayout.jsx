import { Outlet } from "react-router-dom";
import NavbarTop from "../components/nav/NavbarTop";
import Menu from "../components/nav/Menu";
export default function RootLayout() {
  return (
    <div className="flex flex-col h-screen">
      <NavbarTop />
      <div className="flex flex-1">
        <Menu />
        <main className="flex-1 flex p-6 overflow-y-auto justify-center items-start mt-20">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
