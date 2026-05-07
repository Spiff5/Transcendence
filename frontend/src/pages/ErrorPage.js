import { useRouteError } from "react-router-dom";
import styles from "./Pages.module.css";


export default function ErrorPage() {
  const error = useRouteError();

  return (
    <div>
      <h1>Il y a eu un problème.</h1>
      <p>{error.name}</p>
      <p>{error.statusText || error.message}</p>
    </div>
  );
}