// Modal.jsx
import React, { useState } from "react";

const Modal = ({ setBooks }) => {
  const [name, setName] = useState("");
  const [j, setJ] = useState("");
  const [image, setImage] = useState("");
  const [description, setDescription] = useState("");

  const handlebutton = () => {
    const newBook = {
      id: Date.now(),
      name,
      j,
      image,
      description,
    };

    console.log("Добавлен объект:", newBook);

    setBooks((prev) => [...prev, newBook]);

    setName("");
    setJ("");
    setImage("");
    setDescription("");

    document.getElementById("my_modal_3").close();
  };

  return (
    <div>
      <button
        className="btn rounded-2xl"
        onClick={() => document.getElementById("my_modal_3").showModal()}
      >
        open modal
      </button>
      <dialog id="my_modal_3" className="modal bg-white">
        <div className="modal-box bg-white rounded-2xl">
          <form method="dialog">
            <button className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2">
              ✕
            </button>
          </form>

          <input
            type="text"
            className="input border rounded-2xl w-[405px] mb-5"
            placeholder="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <input
            type="text"
            className="input border rounded-2xl w-[405px] mb-5"
            placeholder="j"
            value={j}
            onChange={(e) => setJ(e.target.value)}
          />
          <input
            type="text"
            className="input border rounded-2xl w-[405px] mb-5"
            placeholder="image url"
            value={image}
            onChange={(e) => setImage(e.target.value)}
          />
          <textarea
            className="w-[405px] border rounded-2xl h-[88px] mb-5 p-2"
            placeholder="description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
          <div className="text-end">
            <button
              type="button"
              onClick={handlebutton}
              className="border-1 input w-18 bg-gray rounded-2xl text-black cursor-pointer hover:text-white hover:bg-red-600 transition-all hover:border-none font-bold"
            >
              + Add
            </button>
          </div>
        </div>
      </dialog>
    </div>
  );
};

export default Modal;
