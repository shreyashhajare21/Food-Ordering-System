import "./App.css";
import { ThemeProvider, CssBaseline } from "@mui/material";
import { darkTheme } from "./Theme/DarkTheme";
import CustomerRouter from "./Routers/CustomerRouter";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getUser } from "./component/State/Authentication/Action";
import { LOGIN_SUCCESS } from "./component/State/Authentication/ActionType";
import { findCart } from "./component/State/Cart/Action";
import Routers from "./Routers/Routers";

function App() {

  const dispatch = useDispatch();

  const auth = useSelector((state) => state.auth);

  useEffect(() => {

    const storedJwt = localStorage.getItem("jwt");

    if (storedJwt) {
      dispatch({
        type: LOGIN_SUCCESS,
        payload: storedJwt,
      });

      dispatch(getUser(storedJwt));
      dispatch(findCart(storedJwt));
    }

  }, [dispatch]);

  return (
    <ThemeProvider theme={darkTheme}>
      <CssBaseline />
      <Routers />

    </ThemeProvider>
  );
}

export default App;