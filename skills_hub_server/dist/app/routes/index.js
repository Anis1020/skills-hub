"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const routes_1 = require("../modules/users/routes");
const router = (0, express_1.Router)();
const routerProvider = [
    {
        path: "/users",
        route: routes_1.UserRoutes,
    },
    //   {
    //     path: "/students",
    //     route: StudentRouter,
    //   },
];
routerProvider.forEach((route) => router.use(route.path, route.route));
exports.default = router;
