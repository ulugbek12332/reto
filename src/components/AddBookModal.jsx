// import React, { useState } from "react";

// const Modal = () => {
//   const [name, setName] = useState("");
//   const [developer, setdeveloper] = useState("");
//   const [image, setImage] = useState("");
//   const [books, setBooks] = useState([]);
//   cosnt [description, setDescription] = useState("")
//   console.log(name)
//   const handlebutton = () => {
//     const newBook = {
//       id: Date.now(),
//       name,
//       author,
//       image,
//       description,
//     };

//     console.log("NAME:", newBook.name)

//     console.log("Добавлен объект:", newBook.name);

//     setBooks((prev) => [...prev, newBook]);

//     setName("");
//     setAuthor("");
//     setImage("");
//     setDescription("");

//     document.getElementById("my_modal_3").close();
//   };

//   return (
//     <div>
//       <button
//         className="btn rounded-2xl"
//         onClick={() => document.getElementById("my_modal_3").showModal()}
//       >
//         open modal
//       </button>

//       <dialog id="my_modal_3" className="modal bg-white">
//         <div className="modal-box bg-white rounded-2xl">
//           <form method="dialog">
//             <button className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2">
//               ✕
//             </button>
//           </form>

//           <input
//             type="text"
//             className="input border rounded-2xl w-[405px] mb-5"
//             placeholder="name"
//             name="name"
//             value={name}
//             onChange={(e) => setName(e.target.value)}
//           />
//           <input
//             type="text"
//             className="input border rounded-2xl w-[405px] mb-5"
//             placeholder="author"
//             value={author}
//             onChange={(e) => setdeveloper(e.target.value)}
//           />
//           <input
//             type="text"
//             className="input border rounded-2xl w-[405px] mb-5"
//             placeholder="image url"
//             value={image}
//             onChange={(e) => setImage(e.target.value)}
//           />
//           <textarea
//             className="w-[405px] border rounded-2xl h-[88px] mb-5 p-2"
//             placeholder="description"
//             value={description}
//             onChange={(e) => setDescription(e.target.value)}
//           />
//           <div className="text-end">
//             <button
//               type="button"
//               onClick={handlebutton}
//               className="border-1 input w-18 bg-gray rounded-2xl text-black cursor-pointer hover:text-white hover:bg-red-600 transition-all hover:border-none font-bold"
//             >
//               + Add
//             </button>
//           </div>
//         </div>
//       </dialog>

//       <div className="mt-5 grid grid-cols-3 gap-4">
//         {books.map((item) => (
//           <div
//             key={item.id}
//             className="border rounded-2xl p-3 shadow-md bg-white"
//           >
//             {item.image && (
//               <img
//                 src={item.image}
//                 alt={item.name}
//                 className="w-full h-40 object-cover rounded-lg mb-2"
//               />
//             )}
//             <h2 className="font-bold text-lg">{item.name}</h2>
//             <p className="text-gray-600">{item.developer}</p>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default Modal;
