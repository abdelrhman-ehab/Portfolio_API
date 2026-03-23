import { Admin } from "../models/admin.model.js"

export const getAdminData = async (req, res) => {
    try {
        res.json({
            message: 'success',
            data: await Admin.find()
        })
    } catch (error) {
        res.status(500).json({
            msg: 'error',
            error: error
        })
    }
}

export const addAdmin = async (req, res) => {
    try {
        const existingAdmin = await Admin.findOne()
        if (existingAdmin) {
            res.json({
                message: 'there is already admin',
            })
        } else {
            await Admin.create({
                name: req.body.name,
                title: req.body.title,
                description: req.body.description,
                phone: req.body.phone,
                linkedIn: req.body.linkedIn,
                github: req.body.github,
                gmail: req.body.gmail,
                email: req.body.email,
                password: req.body.password,
                skills: req.body.skills
            })

            res.json({
                message: 'Email Created Successfully',
                data: await Admin.find()
            })
        }
    } catch (error) {
        res.status(500).json({
            msg: 'error',
            error: error
        })
    }

}

export const updateAdmin = async (req, res) => {
    try {
        const updatedAdmin = {}
        if (req.body.name) updatedAdmin.name = req.body.name
        if (req.body.title) updatedAdmin.title = req.body.title
        if (req.body.email) updatedAdmin.email = req.body.email
        if (req.body.password) updatedAdmin.password = req.body.password
        if (req.body.description) updatedAdmin.description = req.body.description
        if (req.body.linkedIn) updatedAdmin.linkedIn = req.body.linkedIn
        if (req.body.github) updatedAdmin.github = req.body.github
        if (req.body.gmail) updatedAdmin.gmail = req.body.gmail
        if (Array.isArray(req.body.skills)) {
            updatedAdmin.$addToSet = {
                skills: { $each: req.body.skills }
            }
        }
        await Admin.findByIdAndUpdate(
            req.params.adminId,
            updatedAdmin
        )

        res.json({
            message: 'success',
            data: await Admin.find()
        })
    } catch (error) {
        res.status(500).json({
            msg: 'error',
            error: error
        })
    }
}