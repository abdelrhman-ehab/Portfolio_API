import express from 'express'
import { addProject, deleteProject, getProjects, updateProject } from '../controllers/projects.controller.js'

const projectsRouter = express.Router()

projectsRouter.get('/', getProjects)
projectsRouter.post('/', addProject)
projectsRouter.delete('/:projectId', deleteProject)
projectsRouter.patch('/:projectId', updateProject)

export default projectsRouter