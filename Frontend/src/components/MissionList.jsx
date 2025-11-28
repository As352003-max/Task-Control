import React from "react";

/**
 * Simple list with delete & details buttons (edit handled in parent).
 * Props:
 *   missions      – array of mission objects
 *   onDelete(id)
 *   onSelect(mission) – show details
 */
const MissionList = ({ missions, onDelete, onSelect }) => {
  if (!missions.length)
    return <p className="text-gray-400">No missions found.</p>;

  return (
    <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-4">
      {missions.map((m) => (
        <div
          key={m._id}
          className="bg-gray-800 p-4 rounded-lg shadow flex flex-col"
        >
          <h4 className="text-lg font-semibold text-white">{m.name}</h4>
          <p className="text-gray-400 flex-1 line-clamp-3">{m.description}</p>
          <p className="text-sm text-gray-500 mt-2">
            Launch: {new Date(m.launchDate).toLocaleDateString()}
          </p>

          <div className="flex justify-end gap-2 mt-4">
            <button
              onClick={() => onSelect(m)}
              className="px-3 py-1 bg-blue-600 hover:bg-blue-700 text-sm rounded"
            >
              Details
            </button>
            <button
              onClick={() => onDelete(m._id)}
              className="px-3 py-1 bg-red-600 hover:bg-red-700 text-sm rounded"
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default MissionList;
