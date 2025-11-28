// backend/src/controllers/missionController.js
import asyncHandler from 'express-async-handler';
import Mission from '../models/Mission.js';

const createMission = asyncHandler(async (req, res) => {
  const { name, description } = req.body;

  if (!name) {
    res.status(400);
    throw new Error('Mission name is required');
  }

  const mission = await Mission.create({
    name,
    description,
    status: 'active',
    startTime: Date.now(),
    elapsed: 0,
  });

  res.status(201).json(mission);
});

const getMissions = asyncHandler(async (req, res) => {
  const missions = await Mission.find({});
  res.status(200).json(missions);
});

const getMissionById = asyncHandler(async (req, res) => {
  const mission = await Mission.findById(req.params.id);

  if (mission) {
    res.status(200).json(mission);
  } else {
    res.status(404);
    throw new Error('Mission not found');
  }
});

const updateMission = asyncHandler(async (req, res) => {
  const { name, description, status, startTime, endTime, elapsed } = req.body;

  const mission = await Mission.findById(req.params.id);

  if (!mission) {
    res.status(404);
    throw new Error('Mission not found');
  }

  mission.name = name !== undefined ? name : mission.name;
  mission.description = description !== undefined ? description : mission.description;
  mission.status = status !== undefined ? status : mission.status;
  mission.startTime = startTime !== undefined ? startTime : mission.startTime;
  mission.endTime = endTime !== undefined ? endTime : mission.endTime;
  mission.elapsed = elapsed !== undefined ? elapsed : mission.elapsed;

  const updatedMission = await mission.save();
  res.status(200).json(updatedMission);
});

const deleteMission = asyncHandler(async (req, res) => {
    const mission = await Mission.findById(req.params.id);

    if (!mission) {
        res.status(404);
        throw new Error('Mission not found');
    }

    await Mission.deleteOne({ _id: mission._id });

    res.status(200).json({ message: 'Mission removed successfully' });
});

export { createMission, getMissions, getMissionById, updateMission, deleteMission };