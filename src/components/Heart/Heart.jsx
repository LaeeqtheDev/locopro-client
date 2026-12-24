import { useContext, useEffect, useState } from "react";
import { AiFillHeart, AiOutlineHeart } from "react-icons/ai";
import { useMutation } from "react-query";
import { useAuth0 } from "@auth0/auth0-react";
import useAuthCheck from "../../hooks/useAuthCheck";
import UserDetailContext from "../../context/UserDetailContext";
import { updateFavourites } from "../../utils/common";
import { toFav } from "../../utils/api";
import "./Heart.css";

const Heart = ({ id }) => {
  const { validateLogin } = useAuthCheck();
  const { user } = useAuth0();
  const {
    userDetails: { favourites },
    setUserDetails,
  } = useContext(UserDetailContext);
  const [saved, setSaved] = useState(false);

  useEffect(() => setSaved(Boolean(favourites?.includes(id))), [favourites, id]);

  const { mutate } = useMutation({
    mutationFn: () => toFav(id, user?.email),
    onSuccess: () => {
      setUserDetails((prev) => ({
        ...prev,
        favourites: updateFavourites(id, prev.favourites),
      }));
    },
  });

  const handleLike = (e) => {
    e.stopPropagation();
    if (validateLogin()) {
      mutate();
      setSaved((prev) => !prev);
    }
  };

  return (
    <button
      type="button"
      className={`heart ${saved ? "saved" : ""}`}
      aria-label={saved ? "Remove from favourites" : "Save to favourites"}
      aria-pressed={saved}
      onClick={handleLike}
    >
      {saved ? <AiFillHeart size={22} /> : <AiOutlineHeart size={22} />}
    </button>
  );
};

export default Heart;
