import * as yup from "yup";

export const validationSchema = yup.object().shape({
  amount: yup
    .number()
    .typeError("Amount must be a valid number")
    .required("Amount is required"),
});
