import { Outlet } from "react-router-dom";
// استدعي الـ Navbar والـ Footer بتوعك هنا لو جاهزين

export default function MainLayout() {
  return (
    <>
      {/* <Navbar /> */}
      <main>
        <Outlet />
      </main>
      {/* <Footer /> */}
    </>
  );
}
