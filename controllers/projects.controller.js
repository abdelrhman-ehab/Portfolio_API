import express from 'express'
import { Projects } from '../models/projects.model.js'
const app = express()

export const getProjects = async (req, res) => {
    try {
        res.json({
            message: 'success',
            projects: await Projects.find(),
            numOfProjects: (await Projects.find()).length
        })

    } catch (error) {
        res.status(500).json({
            msg: 'error',
            error: error
        })
    }
}

export const addProject = async (req, res) => {
    try {
        const { projectName, projectDescription, skills } = req.body
        await Projects.create({
            projectName,
            projectDescription,
            skills
        })

        res.json({
            message: 'success',
            projects: await Projects.find(),
            numOfProjects: (await Projects.find()).length
        })

    } catch (error) {
        res.status(500).json({
            msg: 'error',
            error: error
        })
    }
}

export const deleteProject = async (req, res) => {
    try {
        await Projects.findByIdAndDelete(req.params.projectId)
        res.json({
            message: 'success',
            projects: await Projects.find()
        })
    } catch (error) {
        res.status(500).json({
            msg: 'error',
            error: error
        })
    }
}

export const updateProject = async (req, res) => {
    try {
        const updatedProject = {}
        if (req.body.projectName) updatedProject.projectName = req.body.projectName
        if (req.body.projectDescription) updatedProject.projectDescription = req.body.projectDescription
        if (Array.isArray(req.body.skills)) {
            updatedProject.$addToSet = {
                skills: { $each: req.body.skills }
            }
        }
        await Projects.findByIdAndUpdate(
            req.params.projectId,
            updatedProject
        )

        res.json({
            message: 'success',
            projects: await Projects.find()
        })
    } catch (error) {
        res.status(500).json({
            msg: 'error',
            error: error
        })
    }
}