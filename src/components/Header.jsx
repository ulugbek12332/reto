// // Header.jsx
// import React from "react";

// const Header = ({ book }) => {
//   return (
//     <div className="bg-white p-4 shadow rounded flex gap-4 items-start text-black">
//       <img
//         src={book?.image}
//         alt={book?.name}
//         className="w-16 h-24 object-cover rounded"
//       />
//       <div>
//         <h3 className="text-lg font-bold">{book?.name}</h3>
//         <p className="text-sm text-gray-600">{book?.j}</p>
//         <p className="text-xs">{book?.description}</p>
//       </div>
//     </div>
//   );
// };

// export default Header;

// Header.jsx
import React from "react";

const Header = ({ book }) => {
  return (
    <div className="bg-white rounded-lg shadow hover:shadow-lg transition-shadow p-4 w-60">
      <img
        src={book?.image || "/placeholder.jpg"}
        alt={book?.name}
        className="w-full h-40 object-cover rounded mb-3"
      />
      <h3 className="font-bold text-lg mb-1">{book?.name}</h3>
      <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full">
        {book?.j}
      </span>
      <p className="text-gray-600 text-sm mt-2 line-clamp-2">
        {book?.description}
      </p>
    </div>
  );
};

export default Header;