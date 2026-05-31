import {
  Button,
  FormControl,
  IconButton,
  InputAdornment,
  InputLabel,
  MenuItem,
  Select,
  TextField,
  Typography,
} from "@mui/material";
import { Field, Formik, Form } from "formik";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import { registerUser } from "../State/Authentication/Action";
import { useDispatch } from "react-redux";

const initialValue = {
  fullName: "",
  email: "",
  password: "",
  role: "ROLE_CUSTOMER", 
};

const RegisterForm = () => {
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleSubmit = (values) => {
    console.log("Form Values : ",values);
    dispatch(registerUser({userData:values,navigate}))
  };

  return (
    <div className="flex justify-center mt-10">
      <div className="w-[320px]">
        <Typography variant="h5" className="text-center" sx={{ mb: 2 }}>
          Register
        </Typography>

        <Formik initialValues={initialValue} onSubmit={handleSubmit}>
          {({ values, handleChange }) => (
            <Form>
              <div className="flex flex-col items-center">
                <Field
                  as={TextField}
                  name="fullname"
                  label="Full Name"
                  variant="outlined"
                  margin="normal"
                  sx={{ width: "250px" }}
                />

                <Field
                  as={TextField}
                  name="email"
                  label="Email"
                  variant="outlined"
                  margin="normal"
                  sx={{ width: "250px" }}
                />

                <Field
                  as={TextField}
                  name="password"
                  label="Password"
                  type={showPassword ? "text" : "password"}
                  variant="outlined"
                  margin="normal"
                  sx={{ width: "250px" }}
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

                <FormControl sx={{ width: "250px", mt: 2 }}>
                  <InputLabel id="role-label">Role</InputLabel>
                  <Select
                    labelId="role-label"
                    id="role"
                    name="role"
                    value={values.role}
                    onChange={handleChange}
                    label = "Role"
                  >
                    <MenuItem value="ROLE_CUSTOMER">Customer</MenuItem>
                    <MenuItem value="ROLE_RESTAURANT_OWNER">Restaurant Owner</MenuItem>
                  </Select>
                </FormControl>

                <Button
                  sx={{ mt: 3, py: 1.5, width: "250px" }}
                  type="submit"
                  variant="contained"
                >
                  Register
                </Button>
              </div>
            </Form>
          )}
        </Formik>

        <Typography variant="body2" align="center" sx={{ mt: 3 }}>
          Already have an account?
          <Button size="small" onClick={() => navigate("/account/login")}>
            Login
          </Button>
        </Typography>
      </div>
    </div>
  );
};

export default RegisterForm;