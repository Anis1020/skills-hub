import { catchAsync } from "../../utills/catchAsync";
import { UserService } from "./services";

const createUser = catchAsync(async (req, res) => {
  const user = await UserService.createUserIntoDB(req.body);
  res.json({
    success: true,
    message: "Users Create successfully",
    data: user,
  });
});

const getAllUsers = catchAsync(async (req, res) => {
  const users = await UserService.getAllUsers();
  res.json({
    success: true,
    message: "Users retrieved successfully",
    data: users,
  });
});

const getUser = catchAsync(async (req, res) => {
  const user = await UserService.getSingleUser(req.params.id);
  res.json({
    success: true,
    message: "User Single User successfully",
    data: user,
  });
});

const updateUser = catchAsync(async (req, res) => {
  const { id } = req.params;

  const user = await UserService.updateUser(id, req.body);
  res.json({
    success: true,
    message: "User Update successfully",
    data: user,
  });
});

const deleteUser = catchAsync(async (req, res) => {
  const user = await UserService.deleteUser(req.params.id);
  res.json({
    success: true,
    message: "User Delete successfully",
    data: user,
  });
});

export const UserController = {
  createUser,
  getAllUsers,
  getUser,
  updateUser,
  deleteUser,
};
