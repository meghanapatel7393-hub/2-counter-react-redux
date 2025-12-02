import { useRef } from "react";
import { useDispatch } from "react-redux";

const Controls = () => {
  const dispatch = useDispatch();
  const inputElement = useRef();

  const handleIncrement = () => dispatch({ type: "INCREMENT" });
  const handleDecrement = () => dispatch({ type: "DECREMENT" });
  const handleReset = () => {
    dispatch({ type: "RESET" });
    inputElement.current.value = "";
  };
  const handleAdd = () => {
    const value = inputElement.current.value; // this is a STRING

    if (value.trim() === "" || isNaN(value)) {
      alert("Please enter a valid number!");
      return;
    }

    dispatch({ type: "ADD", payload: parseInt(value) });
    inputElement.current.value = "";
  };

  const handleSub = () => {
    const value = inputElement.current.value;

    if (value.trim() === "" || isNaN(value)) {
      alert("Please enter a valid number!");
      return;
    }

    dispatch({ type: "SUB", payload: parseInt(value) });
    inputElement.current.value = "";
  };

  const handlePrivacyToggle = () => {
    dispatch({ type: "TOGGLE_PRIVACY" });
  };

  return (
    <>
      <div className="d-grid gap-2 d-sm-flex justify-content-sm-center">
        <button
          type="button"
          className="btn btn-primary"
          onClick={handleIncrement}
        >
          +1
        </button>

        <button
          type="button"
          className="btn btn-success"
          onClick={handleDecrement}
        >
          -1
        </button>
        <button
          type="button"
          className="btn btn-warning"
          onClick={handlePrivacyToggle}
        >
          Privacy Toggle
        </button>
      </div>
      <div className="d-grid gap-2 d-sm-flex justify-content-sm-center control-row">
        <input
          ref={inputElement}
          type="text"
          placeholder="Enter Number"
          className="number-input"
        />

        <button type="button" className="btn btn-info" onClick={handleAdd}>
          Add
        </button>
        <button type="button" className="btn btn-danger" onClick={handleSub}>
          Sub
        </button>
        <button type="button" className="btn btn-warning" onClick={handleReset}>
          Reset
        </button>
      </div>
    </>
  );
};

export default Controls;
