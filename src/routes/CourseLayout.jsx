import { Outlet } from "react-router-dom";
export default function CourseLayout() {
  return (
    <>
      <Outlet />
    </>
  );
}
export async function loader() {
  const response = await fetch("http://localhost:3000/course");
  const results = await response.json();
  return results;
}
