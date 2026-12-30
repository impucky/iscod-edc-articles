const User = require("./users.model");
const bcrypt = require("bcrypt");

class UserService {
  getAll() {
    return User.find({}, "-password");
  }

  get(id) {
    return User.findById(id, "-password");
  }

  create(data) {
    const user = new User(data);

    return user.save();
  }

  async update(id, data) {
    const user = await User.findById(id);

    if (!user) {
      return null;
    }

    user.set(data);

    return user.save();
  }

  delete(id) {
    return User.deleteOne({ _id: id });
  }

  async checkPasswordUser(email, password) {
    const user = await User.findOne({ email });

    if (!user) {
      return false;
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return false;
    }

    return user._id;
  }
}

module.exports = new UserService();
