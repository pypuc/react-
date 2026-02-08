import { LoginForm } from "./components/LoginForm"
import { Home } from "./pages/Home"
import { Articles } from "./components/Articles"
import { use, useState } from "react"

export default function App() {

  const [isAuth, setAuth] = useState(true)
  return (
    <div>
      <Home isAuth={isAuth} />
    </div>
  );
}
