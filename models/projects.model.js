import mongoose from 'mongoose'

const projectSchema = new mongoose.Schema({
    projectName: String,
    projectDescription: String,
    skills: [String]
})

export const Projects = mongoose.model('Projects', projectSchema)
