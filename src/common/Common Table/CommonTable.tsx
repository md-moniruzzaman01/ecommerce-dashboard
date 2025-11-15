'use client';
import React from 'react';
import { IoMdEye } from 'react-icons/io';
import { MdModeEdit, MdDelete } from 'react-icons/md';
import { NavLink } from 'react-router-dom';

interface Column {
  key: string;
  label: string;
  render?: (value: any, row: any) => React.ReactNode;
}

interface TableProps {
  columns: Column[];
  data: any[];
  onEdit?: (id: string) => void;
  onDelete?: (id: string) => void;
  viewLink?: string; // Base URL for view
  editLink?: string; // Base URL for edit
}

const Table: React.FC<TableProps> = ({
  columns,
  data,
  onDelete,

  viewLink,
  editLink,
}) => {
  return (
    <div className="overflow-x-auto md:max-w-full max-w-[35svh] ">
      <table className="min-w-full  border-gray-200  rounded-md">
        <thead>
          <tr className="bg-gray-100 text-gray-700 dark:text-gray-200 dark:bg-[#282828]">
            {columns.map(col => (
              <th key={col.key} className="p-3 text-left font-semibold">
                {col.label}
              </th>
            ))}
            {viewLink && <th className="p-3 text-left">View</th>}
            {onDelete && <th className="p-3 text-left">Delete</th>}
            {editLink && <th className="p-3 text-left">Edit</th>}
          </tr>
        </thead>
        <tbody>
          {data.map((row, index) => (
            <tr
              key={row.id}
              className={`${
                index % 2 === 0 ? 'bg-gray-50' : 'bg-white'
              } hover:bg-gray-100 transition dark:bg-[#3a3a3a93] text-primary dark:text-gray-200`}
            >
              {/* Table Columns */}
              {columns.map(col => (
                <td
                  key={col.key}
                  className="p-3 border-b border-gray-200 dark:border-gray-500"
                >
                  {col.key === 'image' ? (
                    <img
                      src={row[col.key]}
                      alt={row.name}
                      className="w-10 h-10 object-cover rounded"
                    />
                  ) : col.key === 'status' ? (
                    <span
                      className={`px-2 py-1 text-sm rounded-lg ${
                        row.status === 'Pending'
                          ? 'bg-yellow-100 text-yellow-700'
                          : row.status === 'Shipped'
                          ? 'bg-blue-100 text-blue-700'
                          : row.status === 'Canceled'
                          ? 'bg-red-100 text-red-700'
                          : row.status === 'Finished'
                          ? 'bg-orange-100 text-orange-500'
                          : row.status === 'Planned'
                          ? 'bg-purple-200 text-purple-600'
                          : row.status === 'In Stock'
                          ? 'bg-green-100 text-green-800'
                          : 'bg-red-100 text-red-700'
                      }`}
                    >
                      {row[col.key]}
                    </span>
                  ) : col.key === 'price' ? (
                    <span className="font-semibold text-primary dark:text-gray-200">
                      ৳{row[col.key].toLocaleString()}
                    </span>
                  ) : (
                    row[col.key]
                  )}
                </td>
              ))}

              {/* View Button */}
              {viewLink && (
                <td className="p-3 border-b border-gray-200 dark:border-gray-500 text-center">
                  <NavLink
                    to={`${viewLink}/${row.id}`}
                    className="text-primary"
                  >
                    <IoMdEye />
                  </NavLink>
                </td>
              )}

              {/* Delete Button */}
              {onDelete && (
                <td className="p-3 border-b border-gray-200 dark:border-gray-500 text-center">
                  <button
                    onClick={() => onDelete(row.id)}
                    className="text-primary"
                  >
                    <MdDelete />
                  </button>
                </td>
              )}
              {/* Edit Button */}
              {editLink && (
                <td className="p-3 border-b border-gray-200 dark:border-gray-500 text-center">
                  <NavLink
                    to={`${editLink}/${row.id}`}
                    className="text-primary"
                  >
                    <MdModeEdit />
                  </NavLink>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Table;

// 'use client';
// import React, { useState } from 'react';
// import { FaEllipsisV } from 'react-icons/fa';
// import { IoMdEye } from 'react-icons/io';
// import { MdModeEdit, MdDelete } from 'react-icons/md';
// import { NavLink } from 'react-router-dom';
// import Button from '../Button';

// interface Column {
//   key: string;
//   label: string;
//   render?: (value: any, row: any) => React.ReactNode;
// }

// interface TableProps {
//   columns: Column[];
//   data: any[];
//   checkbox?: boolean;
//   onDelete?: (id: string) => void;
//   onEdit?: (id: string) => void;
//   viewLink?: string;
//   editLink?: string;
// }

// const Table: React.FC<TableProps> = ({
//   columns,
//   data = [],
//   checkbox = false,
//   onDelete,
//   onEdit,
//   viewLink,
//   editLink,
// }) => {
//   const [checkedRows, setCheckedRows] = useState<string[]>([]);

//   const handleCheckboxChange = (id: string) => {
//     setCheckedRows(prev =>
//       prev.includes(id) ? prev.filter(rowId => rowId !== id) : [...prev, id]
//     );
//   };

//   const handleAllCheckboxChange = () => {
//     setCheckedRows(prev =>
//       prev.length === data.length ? [] : data.map(row => row.id)
//     );
//   };

//   return (
//     <div className="overflow-x-auto md:max-w-full max-w-[35svh]">
//       <table className="min-w-full bg-white rounded-lg border border-gray-200">
//         <thead>
//           <tr className="bg-gray-100 text-gray-700">
//             {checkbox && (
//               <th className="p-3">
//                 <input
//                   type="checkbox"
//                   className="w-5 h-5"
//                   checked={checkedRows.length === data.length}
//                   onChange={handleAllCheckboxChange}
//                 />
//               </th>
//             )}
//             {columns.map(col => (
//               <th key={col.key} className="p-3 text-left font-semibold">
//                 {col.label}
//               </th>
//             ))}
//             <th className="text-left">Actions</th>
//           </tr>
//         </thead>
//         <tbody>
//           {data.map((row, index) => (
//             <tr
//               key={row.id}
//               className={`${
//                 index % 2 === 0 ? 'bg-gray-50' : 'bg-white'
//               } hover:bg-gray-100 transition`}
//             >
//               {checkbox && (
//                 <td className="p-3">
//                   <input
//                     type="checkbox"
//                     className="w-5 h-5"
//                     checked={checkedRows.includes(row.id)}
//                     onChange={() => handleCheckboxChange(row.id)}
//                   />
//                 </td>
//               )}
//               {columns.map(col => (
//                 <td key={col.key} className="p-3 border-b border-gray-200">
//                   {col.render ? col.render(row[col.key], row) : row[col.key]}
//                 </td>
//               ))}
//               <td className="p-3 border-b border-gray-200 flex gap-2">
//                 {viewLink && (
//                   <NavLink
//                     to={`${viewLink}/${row.id}`}
//                     className="text-blue-500"
//                   >
//                     <IoMdEye />
//                   </NavLink>
//                 )}
//                 {editLink && (
//                   <NavLink
//                     to={`${editLink}/${row.id}`}
//                     className="text-gray-700"
//                   >
//                     <MdModeEdit />
//                   </NavLink>
//                 )}
//                 {onDelete && (
//                   <button
//                     onClick={() => onDelete(row.id)}
//                     className="text-red-600"
//                   >
//                     <MdDelete />
//                   </button>
//                 )}
//               </td>
//             </tr>
//           ))}
//         </tbody>
//       </table>
//     </div>
//   );
// };

// export default Table;
