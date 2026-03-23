import express from 'express'
import { addAdmin, getAdminData, updateAdmin } from '../controllers/admin.controller.js'
const adminRouter = express.Router()

adminRouter.get('/', getAdminData)
adminRouter.post('/', addAdmin)
adminRouter.patch('/:adminId', updateAdmin)

export default adminRouter