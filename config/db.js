import mongoose from "mongoose"

export const connectDataBase = () => {
    try {
        mongoose.connect('mongodb://abdelrhmanehab2904_db_user:abdelrhmanehab2904@ac-spk5zxy-shard-00-00.djuelyu.mongodb.net:27017,ac-spk5zxy-shard-00-01.djuelyu.mongodb.net:27017,ac-spk5zxy-shard-00-02.djuelyu.mongodb.net:27017/?ssl=true&replicaSet=atlas-mgvpwn-shard-0&authSource=admin&appName=Cluster0')
    } catch (error) {
        console.log('faild to connect database', error)
    }
}