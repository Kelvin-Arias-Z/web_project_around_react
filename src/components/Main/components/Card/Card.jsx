import { useContext } from "react";
import CurrentUserContext from "../../../../contexts/CurrentUserContext.js";
import ImagePopup from "../ImagePopup/ImagePopup.jsx";

export default function Card(props) {
  const { currentUser } = useContext(CurrentUserContext);
  const { name, link, isLiked } = props.card;
  const isOwn = props.card.owner === currentUser._id;
  const { handleOpenPopup, onCardLike, onCardDelete } = props;
  function handleLikeClick() {
    onCardLike(props.card);
  }
  function handleDeleteClick() {
    onCardDelete(props.card);
  }
  const imageComponent = {
    title: null,
    children: <ImagePopup card={props.card} />,
  };

  return (
    <li className="card">
      <img
        className="card__image"
        src={link}
        alt={name}
        onClick={() => handleOpenPopup(imageComponent)}
      />
      {isOwn && (
        <button
          aria-label="Eliminar tarjeta"
          className="card__delete-button"
          type="button"
          onClick={handleDeleteClick}
        />
      )}
      <div className="card__description">
        <h2 className="card__title">{name}</h2>
        <button
          aria-label="Me gusta"
          className={`card__like-button ${
            isLiked ? "card__like-button_is-active" : ""
          }`}
          type="button"
          onClick={handleLikeClick}
        />
      </div>
    </li>
  );
}
