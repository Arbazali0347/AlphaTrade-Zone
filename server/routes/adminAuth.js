import express from "express"
import { adminLogin } from "../controllers/adminAuth.js"

const AdminAuth = express.Router()

AdminAuth.post("/login", adminLogin)

export default AdminAuth