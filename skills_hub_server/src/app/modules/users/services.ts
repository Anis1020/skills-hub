import { IUser } from "./interface";
import { UserModel } from "./schemaModel";

const createUserIntoDB = async (userData: IUser) => {
  const isUserExist = await UserModel.findOne({ email: userData.email });
  if (isUserExist) {
    throw new Error("This user already exist");
  }

  const result = await UserModel.create(userData);
  return result;
};

const getAllUsers = async () => {
  const result = await UserModel.find();
  return result;
};

const getSingleUser = async (id: string) => {
  const result = await UserModel.findOne({ id });
  return result;
};

const updateUser = async (id: string, payload: Partial<IUser>) => {
  const result = await UserModel.findByIdAndUpdate(
    id,
    { ...payload },
    { new: true }
  );

  return result;
};

const deleteUser = async (id: string) => {
  const result = await UserModel.findByIdAndDelete(id);
  return result;
};

export const UserService = {
  createUserIntoDB,
  getAllUsers,
  getSingleUser,
  updateUser,
  deleteUser,
};
