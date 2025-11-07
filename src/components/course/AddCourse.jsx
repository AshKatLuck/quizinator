import AddCourseForm from "./AddCourseForm";
export default function AddCourse() {
  async function handleSaveCourse(course) {
    const savedCourse = await fetch("http://localhost:3000/course", {
      method: "POST",
      headers: {
        "Content-Type": "Application/json",
      },
      body: JSON.stringify(course),
    });
    console.log(savedCourse);
  }
  return (
    <>
      <AddCourseForm onSaveCourse={handleSaveCourse} isNew={true} />
    </>
  );
}
