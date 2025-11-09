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
exports.UserController = void 0;
const catchAsync_1 = require("../../utills/catchAsync");
const services_1 = require("./services");
const createUser = (0, catchAsync_1.catchAsync)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const user = yield services_1.UserService.createUserIntoDB(req.body);
    res.json({
        success: true,
        message: "Users Create successfully",
        data: user,
    });
}));
const getAllUsers = (0, catchAsync_1.catchAsync)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const users = yield services_1.UserService.getAllUsers();
    res.json({
        success: true,
        message: "Users retrieved successfully",
        data: users,
    });
}));
const getUser = (0, catchAsync_1.catchAsync)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const user = yield services_1.UserService.getSingleUser(req.params.id);
    res.json({
        success: true,
        message: "User Single User successfully",
        data: user,
    });
}));
const updateUser = (0, catchAsync_1.catchAsync)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { id } = req.params;
    const user = yield services_1.UserService.updateUser(id, req.body);
    res.json({
        success: true,
        message: "User Update successfully",
        data: user,
    });
}));
const deleteUser = (0, catchAsync_1.catchAsync)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const user = yield services_1.UserService.deleteUser(req.params.id);
    res.json({
        success: true,
        message: "User Delete successfully",
        data: user,
    });
}));
exports.UserController = {
    createUser,
    getAllUsers,
    getUser,
    updateUser,
    deleteUser,
};
