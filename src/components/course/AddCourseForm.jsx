import { Form } from "react-router-dom";
export default function AddCourseForm({ onSaveCourse }) {
  return (
    <Form onSubmit={onSaveCourse}>
      <h1>Add New Course</h1>
      <div className="group">
        <label className="label">Course Title</label>
        <input type="text" id="title" name="title" />
      </div>
      <div className="group">
        <label className="label">Course Description</label>
        <input type="text" id="description" name="description" />
      </div>
      <div className="flex gap-2 justify-center ">
        <button className="btn btn-secondary btn-lg">Cancel</button>
        <button className="btn btn-secondary btn-lg">Save Course</button>
      </div>
    </Form>
  );
}
