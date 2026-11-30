import { useRef, useContext } from "react";
import CurrentUserContext from "../../../../../contexts/CurrentUserContext.js";
import useForm from "../../../../../hooks/useForm.js";

export default function EditAvatar() {
  const { onUpdateAvatar } = useContext(CurrentUserContext);
  const avatarRef = useRef();

  const { errors, isValid, handleChange } = useForm({
    avatar: "",
  });

  function handleSubmit(event) {
    event.preventDefault();

    if (!isValid) return;

    onUpdateAvatar({
      avatar: avatarRef.current.value.trim(),
    });
  }

  return (
    <form
      className="popup__form"
      id="avatar-form"
      noValidate
      onSubmit={handleSubmit}
    >
      <input
        className={`popup__input ${
          errors.avatar ? "popup__input_type_error" : ""
        }`}
        id="avatar-link"
        name="avatar"
        type="url"
        placeholder="Enlace a la imagen"
        required
        ref={avatarRef}
        onChange={handleChange}
      />

      <span className="popup__error" id="avatar-error">
        {errors.avatar}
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
