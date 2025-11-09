"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserService = void 0;
const schemaModel_1 = require("./schemaModel");
const createUserIntoDB = (userData) => __awaiter(void 0, void 0, void 0, function* () {
    const isUserExist = yield schemaModel_1.UserModel.findOne({ email: userData.email });
    if (isUserExist) {
        throw new Error("This user already exist");
    }
    const result = yield schemaModel_1.UserModel.create(userData);
    return result;
});
const getAllUsers = () => __awaiter(void 0, void 0, void 0, function* () {
    const result = yield schemaModel_1.UserModel.find();
    return result;
});
const getSingleUser = (id) => __awaiter(void 0, void 0, void 0, function* () {
    const result = yield schemaModel_1.UserModel.findOne({ id });
    return result;
});
const updateUser = (id, payload) => __awaiter(void 0, void 0, void 0, function* () {
    const result = yield schemaModel_1.UserModel.findByIdAndUpdate(id, Object.assign({}, payload), { new: true });
    return result;
});
const deleteUser = (id) => __awaiter(void 0, void 0, void 0, function* () {
    const result = yield schemaModel_1.UserModel.findByIdAndDelete(id);
    return result;
});
exports.UserService = {
    createUserIntoDB,
    getAllUsers,
    getSingleUser,
    updateUser,
    deleteUser,
};
