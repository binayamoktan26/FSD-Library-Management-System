import React from "react";

import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";
import Form from "react-bootstrap/Form";
import { CustomInput } from "../../components/customInput/CustomInput.jsx";
import useForm from "../../hooks/useForm.js";
import { signInNewUserApi } from "../../services/authAPI.js";
const initialState = {};
const SignInPage = () => {
  const { form, handleOnChange } = useForm(initialState);
  const handleOnSubmit = async (e) => {
    e.preventDefault();
    console.log(form);
    if (form.email && form.password) {
      const { payload } = await signInNewUserApi(form);
      console.log(payload);
      sessionStorage.setItem("accessJWT", payload.accessJWT);
      localStorage.setItem("refreshJWT", payload.refreshJWT);
      // get user and redirect to dashboard
      sessionStorage.setItem("accessJWT", payload.accessJWT.token);

      localStorage.setItem("refreshJWT", payload.refreshJWT);
    } else {
      alert("Please fill all the fields");
    }
  };
  return (
    <div className="sign-page d-flex justify-content-center align-items-center">
      <Card style={{ width: "18rem" }}>
        <Card.Body>
          <Card.Title>Welcome Back To The Library</Card.Title>

          <hr />
          <Form onSubmit={handleOnSubmit}>
            <CustomInput
              label="Email"
              name="email"
              type="email"
              placeholder="Enter your email"
              required
              onChange={handleOnChange}
            />
            <CustomInput
              label="Password"
              name="password"
              type="password"
              placeholder="Enter your password"
              required
              onChange={handleOnChange}
            />
            <div className="d-grid">
              <Button variant="primary" type="submit">
                Sign In
              </Button>
            </div>
          </Form>
          <div className="text-end my-3">
            forgen password ? <a href="/forget-password">Reset Password</a>
          </div>
        </Card.Body>
      </Card>
    </div>
  );
};

export default SignInPage;
