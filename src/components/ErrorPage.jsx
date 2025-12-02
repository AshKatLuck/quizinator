import { useRouteError } from "react-router-dom";
import Card from "../ui/Card";
export default function ErrorPage() {
  const error = useRouteError();
  console.log({ error });
  return (
    <>
      <Card title={error?.message || "Error!!!"}>
        <h1>Something happened</h1>
        <p>{error.message}</p>
      </Card>
    </>
  );
}
