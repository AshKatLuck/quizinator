import { Form } from "react-router-dom";
import homePageImage from "../../assets/homeImg.svg";
import logo from "../../assets/logoNew.png";
import { useRef } from "react";
import NavbarTop from "../../components/nav/NavbarTop";
const dbUrl = import.meta.env.VITE_DB_URL;

export default function Register() {
  const formRef = useRef();
  // function getFormData() {
  //   const fd = new FormData(formRef.current);
  //   const formData = Object.fromEntries(fd.entries());
  //   return formData;
  // }
  // async function registerUser(formData) {
  //   const credentials = {
  //     username: formData.username,
  //     password: formData.password,
  //     email: formData.email,
  //     role: "admin",
  //   };

  //   const response = await fetch(`${dbUrl}/auth/register`, {
  //     method: "POST",
  //     body: JSON.stringify(credentials),
  //     headers: {
  //       "Content-Type": "application/json",
  //     },
  //   });
  //   if (!response.ok) {
  //     const error = await response.json();
  //     throw new Error({ message: error.error });
  //   }
  //   const user = await response.json();
  //   console.log({ user });
  // }
  function onClickCancel(e) {
    e.preventDefault();
    e.target.form.reset();
  }
  // function onClickRegister(e) {
  //   e.preventDefault();
  //   const formData = getFormData();
  //   console.log(formData);
  //   registerUser(formData);
  // }
  return (
    <>
      <NavbarTop />
      <div className="flex w-full h-screen items-center justify-center">
        <div className="w-1/2 h-full flex flex-col items-center justify-center">
          <img className="img h-3/10 w-4/10" src={logo} />

          <Form
            className="max-w-md mx-auto w-full h-5/10"
            ref={formRef}
            method="POST"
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
            <div className="group w-full relative z-0 mb-5">
              <input
                type="email"
                id="email"
                name="email"
                className="block  py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-gray-300 border-b-2 appearance-none dark:text-white dark:border-gray-600 dark:focus:border-blue-500 focus:outline-none focus:ring-0 peer focus:border-blue-600"
                placeholder=""
                required
              />
              <label
                htmlFor="email"
                className="peer:focus:font-medium absolute left-0 text-sm text-gray-500 dark:text-gray-400 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-left peer-focus:start-0 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto peer-focus:text-blue-600 peer-focus:dark:text-blue-500 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6 "
              >
                Email
              </label>
            </div>
            <div className="group w-full relative z-0 mb-5 mt-3 flex flex-start">
              <div className="flex items-center h5">
                <input
                  type="checkbox"
                  id="remember"
                  name="remember"
                  className="w-4 h-4 border border-gray-300 rounded-sm bg-gray-50 focus:ring-3 focus:ring-blue-300 dark:bg-gray-700 dark:border-gray-600 dark:focus:ring-blue-600 dark:ring-offset-gray-800 dark:focus:ring-offset-800 "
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
                onClick={onClickCancel}
              >
                Cancel
              </button>
              <button
                className="btn btn-lg btn-primary text-primary-content rounded-sm w-35 shadow-sm"
                type="submit"
              >
                Register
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

export async function action({ request, params }) {
  const formData = await request.formData();
  console.log(formData);
  async function registerUser(formData) {
    const credentials = Object.fromEntries(formData);
    credentials.role = "admin";
    console.log({ credentials });

    const response = await fetch(`${dbUrl}/auth/register`, {
      method: "POST",
      body: JSON.stringify(credentials),
      headers: {
        "Content-Type": "application/json",
      },
    });
    if (!response.ok) {
      const error = await response.json();
      console.log({ error });
      throw new Error(error.error);
    }
    const user = await response.json();
    console.log({ user });
    return user;
  }

  return registerUser(formData);
}
