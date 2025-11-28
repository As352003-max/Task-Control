import React, { useState } from 'react';

const MissionsPage = () => {
  const [missions, setMissions] = useState([
    { id: 1, title: 'Complete Project Alpha', description: 'Finish the core features by Friday.', status: 'In Progress' },
    { id: 2, title: 'Review Codebase', description: 'Perform a comprehensive code review.', status: 'Pending' },
    { id: 3, title: 'Deploy to Staging', description: 'Push the latest version to staging server.', status: 'Completed' },
  ]);
  const [newMissionTitle, setNewMissionTitle] = useState('');
  const [newMissionDescription, setNewMissionDescription] = useState('');

  const handleCreateMission = (e) => {
    e.preventDefault();
    if (newMissionTitle && newMissionDescription) {
      const newMission = {
        id: missions.length + 1,
        title: newMissionTitle,
        description: newMissionDescription,
        status: 'Pending',
      };
      setMissions([...missions, newMission]);
      setNewMissionTitle('');
      setNewMissionDescription('');
      alert('Mission created successfully!');
    } else {
      alert('Please fill in all fields for the new mission.');
    }
  };

  return (
    <div className="min-h-[calc(100vh-64px)] bg-gray-50 p-6">
      <div className="container mx-auto bg-white rounded-lg shadow-xl p-8">
        <h1 className="text-4xl font-extrabold text-center text-gray-800 mb-8 animate-fade-in-down">
          Your Tasks
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Column 1: Missions List */}
          <div className="animate-fade-in delay-200">
            <h2 className="text-2xl font-bold text-gray-700 mb-4 border-b pb-2">
              All Tasks
            </h2>
            {missions.length === 0 ? (
              <p className="text-gray-600 text-center py-8">No missions yet. Create one!</p>
            ) : (
              <ul className="space-y-4">
                {missions.map((mission) => (
                  <li
                    key={mission.id}
                    className="bg-gray-100 p-4 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-200 border border-gray-200"
                  >
                    <h3 className="text-lg font-semibold text-blue-700">{mission.title}</h3>
                    <p className="text-gray-600 text-sm mt-1">{mission.description}</p>
                    <span className={`inline-block mt-2 px-3 py-1 text-xs font-semibold rounded-full
                      ${mission.status === 'Completed' ? 'bg-green-100 text-green-800' :
                        mission.status === 'In Progress' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-gray-200 text-gray-700'}`}>
                      {mission.status}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Column 2: Create New Mission */}
          <div className="animate-fade-in delay-400">
            <h2 className="text-2xl font-bold text-gray-700 mb-4 border-b pb-2">
              Create New Tasks
            </h2>
            <form onSubmit={handleCreateMission} className="bg-gray-100 p-6 rounded-lg shadow-md">
              <div className="mb-4">
                <label htmlFor="taskTitle" className="block text-gray-700 text-sm font-semibold mb-2">
                  Task Title
                </label>
                <input
                  type="text"
                  id="taskTitle"
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="e.g., Design UI Mockups"
                  value={newMissionTitle}
                  onChange={(e) => setNewMissionTitle(e.target.value)}
                  required
                />
              </div>
              <div className="mb-6">
                <label htmlFor="missionDescription" className="block text-gray-700 text-sm font-semibold mb-2">
                  Description
                </label>
                <textarea
                  id="missionDescription"
                  rows="4"
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Detailed description of the mission objectives..."
                  value={newMissionDescription}
                  onChange={(e) => setNewMissionDescription(e.target.value)}
                  required
                ></textarea>
              </div>
              <button
                type="submit"
                className="w-full bg-indigo-600 text-white py-2 rounded-md hover:bg-indigo-700 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 font-semibold"
              >
                Add Tasks
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MissionsPage;