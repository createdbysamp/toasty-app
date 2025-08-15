import { useContext } from "react";
import { ToastsDispatchContext } from "../contexts/ToastsContext";

function CheersButton() {
  const dispatch = useContext(ToastsDispatchContext);

  return (
    <button
      type="button"
      className="btn btn-primary w-25"
      onClick={() => {
        dispatch({
          type: "ADD_TOAST",
          payload: {
            message: "Cheers! 🍻",
            variant: "info",
          },
        });
      }}
    >
      cheers
    </button>
  );
}

export default CheersButton;
