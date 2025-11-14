import { Form, useParams } from "react-router-dom";
import { useState, useRef } from "react";
export default function NewQuizForm({ addQuizDetails }) {
  const formRef = useRef();
  const { courseId } = useParams();
  function handleSubmitForm(e) {
    e.preventDefault();
    const form = formRef.current;
    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());

    data.dateCreated = new Date().toLocaleString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
    data.lastModified = data.dateCreated;
    data.courseId = courseId;
    formRef.current.reset();
    addQuizDetails(data);
  }
  function handleClickCancel() {
    formRef.current.reset();
  }

  return (
    <Form
      className="w-10/12 flex flex-col justify-center items-center gap-2 border-0 border-gray-200 rounded-sm text-center"
      ref={formRef}
      onSubmit={handleSubmitForm}
    >
      <h1 className="text-3xl text-cyan-700">Create new quiz</h1>
      <div className="flex flex-col gap-1 w-3/4">
        <div className="group flex flex-col w-full mb-5">
          <label className="text-left mb-2 text-xl text-primary">
            Quiz Name
          </label>
          <input
            type="text"
            placeholder="Type Quiz name Here"
            className="border-b-3 border-blue-300 focus:outline-none p-1"
            name="title"
            id="title"
          />
        </div>
        <div className="group flex flex-col w-full mb-5">
          <label className="text-left mb-2 text-xl text-primary">Course</label>
          <input
            type="text"
            placeholder="Type Course name Here"
            className="border-b-3 border-blue-300 focus:outline-none p-1"
            name="courseCode"
            id="courseCode"
          />
        </div>
        <div className="group flex flex-col w-full mb-5">
          <label className="text-left mb-2 text-xl text-primary">Date</label>
          <input
            type="date"
            className="border-b-3 border-blue-300 focus:outline-none p-1"
            name="dateCreated"
            id="dateCreated"
          />
        </div>
      </div>

      <div className="group flex w-full justify-center gap-3 mt-5">
        <button
          className="btn btn-primary btn-lg"
          type="button"
          onClick={handleClickCancel}
        >
          Cancel
        </button>
        <button className="btn btn-secondary btn-lg">Add Questions</button>
      </div>
    </Form>
  );
}
