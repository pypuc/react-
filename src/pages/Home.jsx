import { LoginForm } from "../components/LoginForm"
import { Articles } from "../components/Articles"


function Home({ isAuth }) {
    console.log("props", isAuth);

  return (
    <main>
      {isAuth === false && <LoginForm />}
      {isAuth === true && <Articles />}
    </main>
  );
}

export { Home };