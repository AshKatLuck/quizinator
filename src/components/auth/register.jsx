export default function Register({ username, password, remember }) {
  return (
    <>
      <h1> Register</h1>
      <h2>
        {username},{password},{remember ? "yes" : "no"}
      </h2>
    </>
  );
}
