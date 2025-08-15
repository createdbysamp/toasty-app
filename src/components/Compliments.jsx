import { useContext } from "react";
import { randomCompliment } from "../data/dev-compliments";
import { ToastsDispatchContext } from "../contexts/ToastsContext";

function Compliments() {
  const dispatch = useContext(ToastsDispatchContext);

  const handleClick = () => {
    const compliment = randomCompliment();
    dispatch({
      type: "ADD_TOAST",
      payload: {
        message: compliment,
        variant: "success",
      },
    });
  };

  return (
    <div className="card shadow">
      <div className="card-body">
        <button
          type="button"
          onClick={handleClick}
          className="btn btn-success w-100"
        >
          click here to get a free compliment
        </button>
      </div>
    </div>
  );
}

export default Compliments;
