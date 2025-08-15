import { useContext, useState } from "react";
import { ToastsDispatchContext } from "../contexts/ToastsContext";

const initialFormState = { variant: "info", message: "" };

function MessageForm() {
  const [formState, setFormState] = useState(initialFormState);
  const dispatch = useContext(ToastsDispatchContext);

  const handleSubmit = (e) => {
    e.preventDefault();

    dispatch({
      type: "ADD_TOAST",
      payload: {
        message: formState.message,
        variant: formState.variant,
      },
    });
    setFormState(initialFormState);
  };

  const handleChange = (e) => {
    setFormState({ ...formState, [e.target.name]: e.target.value });
  };

  return (
    <div className="card shadow mb-3">
      <div className="card-body">
        <h3 className="lead mb-4">Toast a message below!</h3>
        <form onSubmit={handleSubmit}>
          <select
            id="variant"
            name="variant"
            value={formState.variant}
            onChange={handleChange}
            className="form-select mb-3"
          >
            <option value="info">Info</option>
            <option value="success">Success</option>
            <option value="warning">Warning</option>
            <option value="danger">Danger</option>
          </select>
          <textarea
            rows={3}
            id="message"
            name="message"
            value={formState.message}
            onChange={handleChange}
            placeholder="Your message here"
            className="form-control mb-3"
          />
          <div className="text-end">
            <button type="submit" className="btn btn-primary">
              toast it
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default MessageForm;
