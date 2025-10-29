import React from "react";

const Mnotes = ({ id, text, deleteHandler }) => {
  return (
    <div className="mainnotes">
      <div>{id}</div>
      <div>{text}</div>
      <button onClick={() => deleteHandler(id)}>Delete</button>
    </div>
  );
};

export default Mnotes;
