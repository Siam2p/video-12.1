import { useState } from 'react';
import padsData from "./pads";
import Pad from "./pad";


function Tem() {

  const [pads, setPads] = useState(padsData);

  function onClickHandler(id){
    setPads(pads.map((pad) => (
      pad.id === id ? { ...pad, on: !pad.on } : pad
    )))
  } 
 
  const ButtonElement = pads.map((pad) => {
    return<Pad key={pad.id} color = {pad.color} on = {pad.on} id={pad.id} onClickHandler={onClickHandler} />
  
  });

  return (
  <main className="w-125 h-125 mt-5 pt-5 pl-5  bg-gray-800 m-auto grid grid-cols-4 grid-rows-4 justify-evenly">
    {ButtonElement}
  </main>
  );
}

export default Tem;
