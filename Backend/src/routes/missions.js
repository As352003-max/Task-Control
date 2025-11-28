// backend/src/routes/missions.js
import express from 'express';
import {
  getMissions,
  createMission,
  getMissionById,
  updateMission,
  deleteMission
} from '../controllers/missionController.js';

const router = express.Router();

router.route('/')
  .get(getMissions)
  .post(createMission);

router.route('/:id')
  .get(getMissionById)
  .put(updateMission)
  .delete(deleteMission);

export default router;