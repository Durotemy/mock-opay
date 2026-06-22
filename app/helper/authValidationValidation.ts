import * as yup from "yup";

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const validationSchema = yup.object().shape({
  phone: yup
    .string()
    .required()

    .label("Phone "),

  password: yup
    .string()
    // .matches(
    //   passwordRegex,
    //   "Password must contain at least one uppercase letter and one special symbol",
    // )
    .required()
    .label("Password"),
});

export const registerValidationSchema = yup.object().shape({
  name: yup.string().required("Name is required").label("Name"),
  nickName: yup.string().label("Nick Name"),
  email: yup
    .string()
    .required()
    .matches(emailRegex, "Invalid email address")
    .label("Email Address"),

  gender: yup.string().required().label("Gender"),
});

export const initialValues = {
  name: "",
  nickName: "",
  email: "",
  gender: "",
};
