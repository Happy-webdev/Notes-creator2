import React from "react";

const Create_notes = ({ texthandler, setHandler, inptext }) => {
  return (
    <div>
      <div className="notes">
        <div className="my_notes">
          <textarea
            col="5"
            row="10"
            placeholder="typing...."
            value={inptext}
            onChange={texthandler}
          ></textarea>

          <span> left</span>
          <div className="footer_notes"></div>
          <button className="submit" onClick={setHandler}>
            submit
          </button>
        </div>
      </div>
    </div>
  );
};

export default Create_notes;
