import { useEffect } from "react";
import { RouterProvider } from "react-router-dom";
import router from "./router";
import user_actions from "./store/actions/users";
import { useAppDispatch } from "./store/hooks";
const { signin_token } = user_actions;

function App() {
  const dispatch = useAppDispatch();
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      void dispatch(signin_token());
    }
  }, [dispatch]);
  return <RouterProvider router={router} />;
}

export default App;
