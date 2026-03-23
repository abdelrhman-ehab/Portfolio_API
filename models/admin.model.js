import mongoose from "mongoose";

const skillsModel = new mongoose.Schema({
    skill: String,
    progress: Number
})

const adminModel = new mongoose.Schema({
    name: String,
    title: String,
    email: String,
    password: String,
    description: String,
    phone: String,
    linkedIn: String,
    github: String,
    gmail: String,
    skills: [skillsModel]
})

export const Admin = mongoose.model('Admin', adminModel)