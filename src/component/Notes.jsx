import React, { useEffect } from "react";
import { useState } from "react";
import Create_notes from "./Create_notes";
import { v4 as uuid } from "uuid";
import "./style.css";

import Mnotes from "./Mnotes";

const Notes = () => {
  const [notes, setNotes] = useState(() => {
    const data = JSON.parse(localStorage.getItem("mydata"));
    return data || [];
  });

  const [inptext, setInpText] = useState(" ");

  const texthandler = (e) => {
    setInpText(e.target.value);
  };

  const setHandler = () => {
    setNotes((prevState) => [
      ...prevState,
      {
        id: uuid(), // you can also use Math.random() fxn for generate random number inp;ace of uuid
        text: inptext,
      },
    ]);
    setInpText("");
  };

  const deleteHandler = (id) => {
    const FilterNotes = notes.filter((note) => note.id !== id);
    setNotes(FilterNotes);
  };

  useEffect(() => {
    localStorage.setItem("mydata", JSON.stringify(notes));
  });

  return (
    <div>
      {notes.map((item) => (
        <Mnotes id={item.id} text={item.text} deleteHandler={deleteHandler} />
      ))}

      <Create_notes
        texthandler={texthandler}
        setHandler={setHandler}
        inptext={inptext}
      />
    </div>
  );
};

export default Notes;
