import { useState } from "react";

export default function useForm(initialValues = {}) {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [isValid, setIsValid] = useState(false);
  function handleChange(event) {
    const { name, value, form } = event.target;

    event.target.setCustomValidity("");

    if (value.trim() === "") {
      event.target.setCustomValidity("Este campo es obligatorio.");
    } else if (value.trim().length < event.target.minLength) {
      event.target.setCustomValidity("El texto es demasiado corto.");
    }

    const { validationMessage, validity } = event.target;

    setValues((previousValues) => ({
      ...previousValues,
      [name]: value,
    }));

    setErrors((previousErrors) => ({
      ...previousErrors,
      [name]: validity.valid ? "" : validationMessage,
    }));

    setIsValid(form.checkValidity());
  }
  return {
    values,
    errors,
    isValid,
    handleChange,
  };
}
