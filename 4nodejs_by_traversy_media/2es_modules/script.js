import getPosts, { getPostById } from "./postController.js";

let postno = 1; // Change this to test different posts

console.log("Id:" + getPosts()[postno].id + "\nTitle: " + getPosts()[postno].tittle.toUpperCase());

console.log("Id:" + getPostById(postno+1).id);