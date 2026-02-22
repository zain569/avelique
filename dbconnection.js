import { MongoClient } from "mongodb";

const url = process.env.MONGODB_URI || 'mongodb+srv://zainnaveed359_db_user:zzaaiinn1.2.3@cluster0.ii7y96v.mongodb.net/?appName=Cluster0'
const dataBase = "e-commerce-site"

const client = new MongoClient(url);

export default async function connection() {
    const connection = await client.connect();
    return await connection.db(dataBase);
}