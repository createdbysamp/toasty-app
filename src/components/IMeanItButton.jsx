import { useContext } from "react";
import { ToastsDispatchContext } from "../contexts/ToastsContext";

function IMeanItButton() {
  const dispatch = useContext(ToastsDispatchContext);

  return (
    <button
      type="button"
      className="btn btn-danger w-25"
      onClick={() => {
        dispatch({
          type: "ADD_TOAST",
          payload: {
            message: "SELF DESTRUCTION!!",
            variant: "danger",
          },
        });
      }}
    >
      do not press x2
    </button>
  );
}

export default IMeanItButton;
