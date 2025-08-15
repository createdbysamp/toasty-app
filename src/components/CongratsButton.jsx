import { useContext } from "react";
import { ToastsDispatchContext } from "../contexts/ToastsContext";

function CongratsButton() {
  const dispatch = useContext(ToastsDispatchContext);

  return (
    <button
      type="button"
      className="btn btn-success w-25"
      onClick={() => {
        dispatch({
          type: "ADD_TOAST",
          payload: {
            message: "Way to GO!",
            variant: "success",
          },
        });
      }}
    >
      congrats
    </button>
  );
}

export default CongratsButton;
