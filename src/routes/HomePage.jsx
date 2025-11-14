import { Form } from "react-router-dom";
import homePageImage from "../assets/homeImg.svg";
import logo from "../assets/logoNew.png";
import { useRef } from "react";
import NavbarTop from "../components/nav/NavbarTop";

import Register from "../components/auth/register";
export default function HomePage() {
  const formRef = useRef();
  function getFormData() {
    const fd = new FormData(formRef.current);
    const formData = Object.fromEntries(fd.entries());
    return formData;
  }
  function onClickRegister(e) {
    e.preventDefault();
    const formData = getFormData();
    console.log(formData);
  }
  function onClickLogin(e) {
    e.preventDefault();
    const formData = getFormData();
    console.log(formData);
  }
  return (
    <>
      <NavbarTop />
      <div className="flex w-full h-screen items-center justify-center">
        <div className="w-1/2 h-full flex flex-col items-center justify-center">
          <img className="img h-3/10 w-4/10" src={logo} />

          <Form
            className="max-w-md mx-auto w-full h-5/10"
            ref={formRef}
            onSubmit={onClickLogin}
          >
            <div className="group w-full relative z-0 mb-5">
              <input
                type="text"
                id="username"
                name="username"
                className="block  py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-gray-300 border-b-2 appearance-none dark:text-white dark:border-gray-600 dark:focus:border-blue-500 focus:outline-none focus:ring-0 peer focus:border-blue-600"
                placeholder=""
                required
                autoFocus
              />
              <label
                htmlFor="username"
                className="peer:focus:font-medium absolute left-0 text-sm text-gray-500 dark:text-gray-400 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-left peer-focus:start-0 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto peer-focus:text-blue-600 peer-focus:dark:text-blue-500 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6 "
              >
                Username
              </label>
            </div>
            <div className="group w-full relative z-0 mb-5">
              <input
                type="password"
                id="password"
                name="password"
                className="block  py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-gray-300 border-b-2 appearance-none dark:text-white dark:border-gray-600 dark:focus:border-blue-500 focus:outline-none focus:ring-0 peer focus:border-blue-600"
                placeholder=""
                required
              />
              <label
                htmlFor="password"
                className="peer:focus:font-medium absolute left-0 text-sm text-gray-500 dark:text-gray-400 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-left peer-focus:start-0 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto peer-focus:text-blue-600 peer-focus:dark:text-blue-500 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6 "
              >
                Password
              </label>
            </div>
            <div className="group w-full relative z-0 mb-5 mt-3 flex flex-start">
              <div className="flex items-center h5">
                <input
                  type="checkbox"
                  id="remember"
                  name="remember"
                  className="w-4 h-4 border border-gray-300 rounded-sm bg-gray-50 focus:ring-3 focus:ring-blue-300 dark:bg-gray-700 dark:border-gray-600 dark:focus:ring-blue-600 dark:ring-offset-gray-800 dark:focus:ring-offset-800 "
                  required
                />
                <label
                  htmlFor="remember"
                  className="ms-2 text-sm font-medium text-gray-500 dark:text-gray-300"
                >
                  Remember Me
                </label>
              </div>
            </div>

            <div className="flex justify-center gap-5">
              <button
                className="btn btn-lg btn-primary text-primary-content rounded-sm w-35 shadow-sm"
                type="button"
                onClick={onClickRegister}
              >
                Register
              </button>
              <button
                className="btn btn-lg btn-primary text-primary-content rounded-sm w-35 shadow-sm"
                type="submit"
              >
                Login
              </button>
            </div>
          </Form>
        </div>
        <div className="w-1/2 flex items-center">
          <img className="img" src={homePageImage} />
        </div>
      </div>
    </>
  );
}
