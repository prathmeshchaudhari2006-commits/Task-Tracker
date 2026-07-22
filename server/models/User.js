const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true }, // bcrypt hashed
  createdAt: { type: Date, default: Date.now }
});

const MongooseUser = mongoose.model('User', UserSchema);

class DynamicUser {
  constructor(data) {
    if (process.env.USE_JSON_DB === 'true') {
      const { MockUser } = require('../config/jsonDb');
      return new MockUser(data);
    }
    return new MongooseUser(data);
  }
}

DynamicUser.findOne = function(...args) {
  if (process.env.USE_JSON_DB === 'true') {
    const { MockUser } = require('../config/jsonDb');
    return MockUser.findOne(...args);
  }
  return MongooseUser.findOne(...args);
};

DynamicUser.findById = function(...args) {
  if (process.env.USE_JSON_DB === 'true') {
    const { MockUser } = require('../config/jsonDb');
    return MockUser.findById(...args);
  }
  return MongooseUser.findById(...args);
};

module.exports = DynamicUser;

