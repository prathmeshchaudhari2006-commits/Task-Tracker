const mongoose = require('mongoose');

const TaskSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  title: { type: String, required: true },
  description: String,
  status: { type: String, default: "pending" }, // "pending" | "completed"
  createdAt: { type: Date, default: Date.now }
});

const MongooseTask = mongoose.model('Task', TaskSchema);

class DynamicTask {
  constructor(data) {
    if (process.env.USE_JSON_DB === 'true') {
      const { MockTask } = require('../config/jsonDb');
      return new MockTask(data);
    }
    return new MongooseTask(data);
  }
}

DynamicTask.find = function(...args) {
  if (process.env.USE_JSON_DB === 'true') {
    const { MockTask } = require('../config/jsonDb');
    return MockTask.find(...args);
  }
  return MongooseTask.find(...args);
};

DynamicTask.findOne = function(...args) {
  if (process.env.USE_JSON_DB === 'true') {
    const { MockTask } = require('../config/jsonDb');
    return MockTask.findOne(...args);
  }
  return MongooseTask.findOne(...args);
};

DynamicTask.findOneAndDelete = function(...args) {
  if (process.env.USE_JSON_DB === 'true') {
    const { MockTask } = require('../config/jsonDb');
    return MockTask.findOneAndDelete(...args);
  }
  return MongooseTask.findOneAndDelete(...args);
};

module.exports = DynamicTask;

