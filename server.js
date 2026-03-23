import express from 'express'
import projectsRouter from './routes/projects.routes.js'
import adminRouter from './routes/admin.routes.js';
import { connectDataBase } from './config/db.js'
const app = express()
const port = 3000
app.use(express.json())
app.use('/projects', projectsRouter)
app.use('/admin', adminRouter)





const runServer = async () => {
    await connectDataBase()
    app.listen(port, () => console.log(`http://localhost${port}`))
}
runServer()