// controllers/userController.js
import users from '../models/userModel.js';

// Get tanan na user
export const getUsers = (req, res) => {
  res.json(users);
};

// Get usa ka user by id
export const getUserById = (req, res) => {
  const userId = parseInt(req.params.id);
  const user = users.find(u => u.id === userId);

  if (!user) {
    return res.status(404).json( "User not found" );
  }

  res.json(user);
};
