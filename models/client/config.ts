import env from "@/app/env";

import { Client,Account,Avatars,Databases,Storage } from "appwrite";

const client=new Client()
    .setEndpoint(env.appwrite.endpoint) //tell that where backend
    .setProject(env.appwrite.projectid); //client is connected with project i mean client is configured


const databases=new Databases(client);
const account=new Account(client);
const avatars=new Avatars(client);
const storage=new Storage(client);


export {client,databases,account,avatars,storage};

// if projectid or endpoint is changed only this file is changed nothing else