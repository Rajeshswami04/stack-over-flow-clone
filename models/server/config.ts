import { Client, Databases, Users, Storage } from "node-appwrite";
import env from "@/app/env";
import { Avatars } from "node-appwrite";
const client = new Client()
  .setEndpoint(env.appwrite.endpoint)
  .setProject(env.appwrite.projectid)
  .setKey(env.appwrite.apikey); // trusted server

const databases = new Databases(client);
const users = new Users(client);
const storage = new Storage(client);
const avatars = new Avatars(client);

export { client, databases, users, storage ,avatars};
