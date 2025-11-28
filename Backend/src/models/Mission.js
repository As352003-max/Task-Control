// backend/src/models/Mission.js
import mongoose from 'mongoose';

const missionSchema = mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    description: {
      type: String,
    },
    status: {
      type: String,
      enum: ['active', 'completed'],
      default: 'active',
    },
    startTime: {
      type: Number,
      default: null,
    },
    endTime: {
      type: Number,
      default: null,
    },
    elapsed: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

const Mission = mongoose.model('Mission', missionSchema);

export default Mission;