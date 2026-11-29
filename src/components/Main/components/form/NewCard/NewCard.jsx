import { useState } from "react";

export default function NewCard({ onAddPlaceSubmit }) {
  const [name, setName] = useState("");
  const [link, setLink] = useState("");
  function handleSubmit(event) {
    event.preventDefault();

    onAddPlaceSubmit({
      name: name,
      link: link,
    });
  }
  return (
    <form
      className="popup__form"
      id="new-card-form"
      noValidate
      onSubmit={handleSubmit}
    >
      <input
        className="popup__input popup__input_type_card-name"
        name="place-name"
        placeholder="Título"
        minLength="2"
        maxLength="30"
        required
        type="text"
        value={name}
        onChange={(event) => setName(event.target.value)}
      />
      <span className="popup__error" id="place-name-error"></span>

      <input
        className="popup__input popup__input_type_url"
        name="link"
        placeholder="Enlace a la imagen"
        required
        type="url"
        value={link}
        onChange={(event) => setLink(event.target.value)}
      />
      <span className="popup__error" id="link-error"></span>

      <button className="button popup__button" type="submit">
        Crear
      </button>
    </form>
  );
}
