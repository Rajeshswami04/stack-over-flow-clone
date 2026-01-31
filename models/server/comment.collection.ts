import { Permission, Role } from "node-appwrite";
import { commentCollection, db } from "../name";
import { databases } from "./config";

export default async function createCommentCollection() {

  // Creating Collection
  await databases.createCollection(
    db,
    commentCollection,
    "Comments",
    [
      Permission.read(Role.any()),
      Permission.create(Role.users()),
      Permission.update(Role.users()),
      Permission.delete(Role.users()),
    ]
  );

  console.log("Comment Collection Created");

  // Creating Attributes
  await Promise.all([
    databases.createStringAttribute(db, commentCollection, "content", 500, true),
    databases.createEnumAttribute(db, commentCollection, "type", ["text", "reply"], true),
    databases.createStringAttribute(db, commentCollection, "postId", 36, true),
    databases.createStringAttribute(db, commentCollection, "userId", 36, true),
  ]);

  console.log("Comment Attributes Created");
}
