import { useRef, useContext } from "react";
import CurrentUserContext from "../../../../../contexts/CurrentUserContext.js";
export default function EditAvatar() {
  const { onUpdateAvatar } = useContext(CurrentUserContext);
  const avatarRef = useRef();
  function handleSubmit(event) {
    event.preventDefault();

    onUpdateAvatar({
      avatar: avatarRef.current.value,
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
        className="popup__input"
        id="avatar-link"
        name="avatar"
        type="url"
        placeholder="Enlace a la imagen"
        required
        ref={avatarRef}
      />
      <span className="popup__error" id="avatar-error"></span>

      <button className="button popup__button" type="submit">
        Guardar
      </button>
    </form>
  );
}
