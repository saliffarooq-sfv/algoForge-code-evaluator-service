"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const pingController_1 = require("../../controllers/pingController");
const v1router = express_1.default.Router();
v1router.get("/ping", pingController_1.pingCheck);
exports.default = v1router;
//# sourceMappingURL=index.js.map