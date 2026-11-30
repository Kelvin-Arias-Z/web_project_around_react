import useForm from "../../../../../hooks/useForm.js";

export default function NewCard({ onAddPlaceSubmit }) {
  const { values, errors, isValid, handleChange } = useForm({
    name: "",
    link: "",
  });

  function handleSubmit(event) {
    event.preventDefault();

    if (!isValid) return;

    onAddPlaceSubmit({
      name: values.name.trim(),
      link: values.link.trim(),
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
        className={`popup__input popup__input_type_card-name ${
          errors.name ? "popup__input_type_error" : ""
        }`}
        name="name"
        placeholder="Título"
        minLength="2"
        maxLength="30"
        required
        type="text"
        value={values.name}
        onChange={handleChange}
      />

      <span className="popup__error" id="place-name-error">
        {errors.name}
      </span>

      <input
        className={`popup__input popup__input_type_url ${
          errors.link ? "popup__input_type_error" : ""
        }`}
        name="link"
        placeholder="Enlace a la imagen"
        required
        type="url"
        value={values.link}
        onChange={handleChange}
      />

      <span className="popup__error" id="link-error">
        {errors.link}
      </span>

      <button
        className={`button popup__button ${
          !isValid ? "popup__button_disabled" : ""
        }`}
        type="submit"
        disabled={!isValid}
      >
        Crear
      </button>
    </form>
  );
}
