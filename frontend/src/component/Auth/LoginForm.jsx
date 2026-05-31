import { Button, TextField, Typography, IconButton, InputAdornment } from "@mui/material";
import { Field, Formik } from "formik";
import React, { useState } from "react";
import { Form } from "formik";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { loginUser } from "../State/Authentication/Action";

const initialValue = {
  email: "",
  password: "",
};

const LoginForm = () => {
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();
  const dispatch=useDispatch();

  const handleSubmit = (values) => {
      dispatch(loginUser({userData:values,navigate}))
  };

  return (
    <div className="flex justify-center mt-10">
  <div className="w-[320px]">   

    <Typography variant="h5" className="text-center">
      Login
    </Typography>

    <Formik onSubmit={handleSubmit} initialValues={initialValue}>
      <Form>
        <Field
          as={TextField}
          name="email"
          label="email"
          fullWidth
          variant="outlined"
          margin="normal"
        />

        <Field
          as={TextField}
          name="password"
          label="password"
          type={showPassword ? "text" : "password"}
          fullWidth
          variant="outlined"
          margin="normal"
          InputProps={{
            endAdornment: (
              <InputAdornment position="end">
                <IconButton
                  onClick={() => setShowPassword(!showPassword)}
                  edge="end"
                >
                  {showPassword ? <VisibilityOff /> : <Visibility />}
                </IconButton>
              </InputAdornment>
            ),
          }}
        />

        <Button
          sx={{ mt: 2, padding: "1rem" }}
          fullWidth
          type="submit"
          variant="contained"
        >
          Login
        </Button>
      </Form>
    </Formik>

    <Typography variant="body2" align="center" sx={{ mt: 3 }}>
      Don't have a account?
      <Button size="small" onClick={() => navigate("/account/register")}>
        Register
      </Button>
    </Typography>

  </div>
</div>
  );
};

export default LoginForm;