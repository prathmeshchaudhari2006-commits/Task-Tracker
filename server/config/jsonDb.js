const fs = require('fs');
const path = require('path');

const DATA_DIR = path.join(__dirname, '../data');

// Ensure data directory exists
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

const getFilePath = (modelName) => {
  return path.join(DATA_DIR, `${modelName.toLowerCase()}s.json`);
};

const readData = (modelName) => {
  const filePath = getFilePath(modelName);
  if (!fs.existsSync(filePath)) {
    fs.writeFileSync(filePath, JSON.stringify([], null, 2));
    return [];
  }
  try {
    const content = fs.readFileSync(filePath, 'utf8');
    return JSON.parse(content);
  } catch (error) {
    console.error(`Error reading ${modelName} data:`, error);
    return [];
  }
};

const writeData = (modelName, data) => {
  const filePath = getFilePath(modelName);
  try {
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
  } catch (error) {
    console.error(`Error writing ${modelName} data:`, error);
  }
};

class MockUser {
  constructor(data) {
    this._id = data._id || 'user_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
    this.name = data.name;
    this.email = data.email;
    this.password = data.password;
    this.createdAt = data.createdAt || new Date().toISOString();
  }

  async save() {
    const users = readData('User');
    const index = users.findIndex(u => u._id === this._id);
    if (index > -1) {
      users[index] = { ...this };
    } else {
      users.push({ ...this });
    }
    writeData('User', users);
    return this;
  }
}

const UserModelMock = {
  findOne: async (query) => {
    const users = readData('User');
    const user = users.find(u => {
      for (let key in query) {
        if (u[key] !== query[key]) return false;
      }
      return true;
    });
    return user ? new MockUser(user) : null;
  },
  findById: (id) => {
    const users = readData('User');
    const user = users.find(u => u._id === id);
    const getUserResult = (fields) => {
      const result = user ? new MockUser(user) : null;
      if (result && fields === '-password') {
        delete result.password;
      }
      return result;
    };
    return {
      select: (fields) => Promise.resolve(getUserResult(fields)),
      then: (onFulfilled, onRejected) => Promise.resolve(getUserResult()).then(onFulfilled, onRejected)
    };
  }
};

// Copy mock functions onto MockUser static methods
Object.assign(MockUser, UserModelMock);

class MockTask {
  constructor(data) {
    this._id = data._id || 'task_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
    this.userId = data.userId;
    this.title = data.title;
    this.description = data.description || '';
    this.status = data.status || 'pending';
    this.createdAt = data.createdAt || new Date().toISOString();
  }

  async save() {
    const tasks = readData('Task');
    const index = tasks.findIndex(t => t._id === this._id);
    if (index > -1) {
      tasks[index] = { ...this };
    } else {
      tasks.push({ ...this });
    }
    writeData('Task', tasks);
    return this;
  }
}

const TaskModelMock = {
  find: (query) => {
    const tasks = readData('Task');
    let filtered = tasks.filter(t => {
      for (let key in query) {
        if (t[key] !== query[key]) return false;
      }
      return true;
    });
    const getTasksResult = (sortQuery) => {
      const sorted = [...filtered];
      if (sortQuery && sortQuery.createdAt === -1) {
        sorted.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
      } else if (sortQuery) {
        sorted.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
      }
      return sorted.map(t => new MockTask(t));
    };
    return {
      sort: (sortQuery) => Promise.resolve(getTasksResult(sortQuery)),
      then: (onFulfilled, onRejected) => Promise.resolve(getTasksResult()).then(onFulfilled, onRejected)
    };
  },
  findOne: async (query) => {
    const tasks = readData('Task');
    const task = tasks.find(t => {
      for (let key in query) {
        if (t[key] !== query[key]) return false;
      }
      return true;
    });
    return task ? new MockTask(task) : null;
  },
  findOneAndDelete: async (query) => {
    const tasks = readData('Task');
    const index = tasks.findIndex(t => {
      for (let key in query) {
        if (t[key] !== query[key]) return false;
      }
      return true;
    });
    if (index === -1) return null;
    const deletedTask = tasks[index];
    tasks.splice(index, 1);
    writeData('Task', tasks);
    return Promise.resolve(new MockTask(deletedTask));
  }
};

// Copy mock functions onto MockTask static methods
Object.assign(MockTask, TaskModelMock);

module.exports = {
  MockUser,
  MockTask
};
