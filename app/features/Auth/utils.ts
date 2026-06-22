import * as yup from "yup";

export const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const passwordRegex = /^(?=.*[A-Z])[A-Za-z\d@$!%*?&]+$/;

export const registrationValidationSchema = yup.object().shape({
  phone: yup.number().required().label("Phone "),
  address: yup.string().required().label("Phone "),
  password: yup.string().required().label("Password"),
});
