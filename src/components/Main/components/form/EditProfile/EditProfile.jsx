import { useContext } from "react";
import useForm from "../../../../../hooks/useForm.js";
import CurrentUserContext from "../../../../../contexts/CurrentUserContext.js";

export default function EditProfile() {
  const { currentUser, handleUpdateUser } = useContext(CurrentUserContext);

  const { values, errors, isValid, handleChange } = useForm({
    name: currentUser.name || "",
    description: currentUser.about || "",
  });

  function handleSubmit(event) {
    event.preventDefault();

    if (!isValid) return;

    handleUpdateUser({
      name: values.name.trim(),
      about: values.description.trim(),
    });
  }
  return (
    <form
      className="popup__form"
      id="edit-profile-form"
      noValidate
      onSubmit={handleSubmit}
    >
      <input
        className={`popup__input popup__input_type_name ${
          errors.name ? "popup__input_type_error" : ""
        }`}
        name="name"
        placeholder="Nombre"
        minLength="2"
        maxLength="40"
        required
        type="text"
        value={values.name}
        onChange={handleChange}
      />
      <span className="popup__error" id="name-error">
        {errors.name}
      </span>

      <input
        className={`popup__input popup__input_type_description ${
          errors.description ? "popup__input_type_error" : ""
        }`}
        name="description"
        placeholder="Acerca de mí"
        minLength="2"
        maxLength="200"
        required
        type="text"
        value={values.description}
        onChange={handleChange}
      />
      <span className="popup__error" id="description-error">
        {errors.description}
      </span>

      <button
        className={`button popup__button ${
          !isValid ? "popup__button_disabled" : ""
        }`}
        type="submit"
        disabled={!isValid}
      >
        Guardar
      </button>
    </form>
  );
}
