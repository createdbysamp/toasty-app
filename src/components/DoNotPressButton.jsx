import { useContext } from "react";
import { ToastsDispatchContext } from "../contexts/ToastsContext";

function DoNotPressButton() {
  const dispatch = useContext(ToastsDispatchContext);

  return (
    <button
      type="button"
      className="btn btn-warning w-25"
      onClick={() => {
        dispatch({
          type: "ADD_TOAST",
          payload: {
            message: "I told you not to press this.",
            type: "warning",
          },
        });
      }}
    >
      do not press
    </button>
  );
}

export default DoNotPressButton;
