import { Form, useNavigate } from "react-router-dom";
import { useRef } from "react";

export default function AddCourseForm({ onSaveCourse, isNew }) {
  const navigate = useNavigate();
  const formRef = useRef();
  function handleCancel() {
    formRef.current.reset();
  }
  function handleSaveCourse(e) {
    e.preventDefault();
    const form = formRef.current;
    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());
    formRef.current.reset();
    onSaveCourse(data);
    navigate("/course");
  }
  return (
    <Form
      ref={formRef}
      onSubmit={handleSaveCourse}
      className="w-11/12 flex flex-col justify-center items-center gap-2 rounded-xl border-2 border-gray-200 p-5 shadow-sm"
    >
      <h1 className="text-3xl text-gray-500 my-5">
        {isNew ? "Add New Course" : "Edit Course"}
      </h1>
      <div className="flex flex-col w-7/10">
        <div className="group flex flex-col my-5">
          <label className="label my-2">Course Code</label>
          <input
            type="text"
            id="code"
            name="code"
            className="outline-none border-b-3 border-blue-300"
          />
        </div>
        <div className="group flex flex-col my-5">
          <label className="label">Course Title</label>
          <input
            type="text"
            id="title"
            name="title"
            className="outline-none border-b-3 border-blue-300"
          />
        </div>
        <div className="group flex flex-col my-5">
          <label className="label">Course Description</label>
          <input
            type="text"
            id="description"
            name="description"
            className="outline-none border-b-3 border-blue-300"
          />
        </div>
        <div className="flex gap-2 justify-center my-5">
          <button
            className="btn btn-secondary btn-lg"
            type="button"
            onClick={handleCancel}
          >
            Cancel
          </button>
          <button className="btn btn-secondary btn-lg" type="submit">
            Save Course
          </button>
        </div>
      </div>
    </Form>
  );
}
