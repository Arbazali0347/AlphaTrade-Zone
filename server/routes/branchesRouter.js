import express from "express";
import ProtectMiddlware from "../middlewares/ProtectMiddlware.js";
import {
  createBranch,
  deleteBranch,
  getBranches,
  updateBranch,
} from "../controllers/branchesController.js";

const BranchesRouter = express.Router();

BranchesRouter.get("/", getBranches);
BranchesRouter.post("/", ProtectMiddlware, createBranch);
BranchesRouter.put("/:id", ProtectMiddlware, updateBranch);
BranchesRouter.delete("/:id", ProtectMiddlware, deleteBranch);

export default BranchesRouter;
