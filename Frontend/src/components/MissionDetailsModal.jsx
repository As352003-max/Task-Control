import React from "react";
import { motion } from "framer-motion";

const backdrop =
  "fixed inset-0 bg-black/60 flex justify-center items-center z-50";

const MissionDetailsModal = ({ mission, onClose }) => {
  if (!mission) return null;

  return (
    <div className={backdrop} onClick={onClose}>
      <motion.div
        onClick={(e) => e.stopPropagation()}
        initial={{ y: "-30%", opacity: 0 }}
        animate={{ y: "0%", opacity: 1 }}
        exit={{ y: "-30%", opacity: 0 }}
        transition={{ duration: 0.3 }}
        className="bg-gray-900 text-white p-6 rounded-lg max-w-lg w-full"
      >
        <h3 className="text-2xl font-bold mb-2">{mission.name}</h3>
        <p className="mb-4">{mission.description}</p>
        <p className="text-gray-400 mb-6">
          Launch Date: {new Date(mission.launchDate).toLocaleDateString()}
        </p>
        <button
          onClick={onClose}
          className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded"
        >
          Close
        </button>
      </motion.div>
    </div>
  );
};

export default MissionDetailsModal;
