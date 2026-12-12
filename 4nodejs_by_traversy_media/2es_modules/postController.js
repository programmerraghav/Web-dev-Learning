const posts = [
    {id:1, tittle: "Post 1"},
    {id:2, tittle: "Post 2"},
];

const getPosts = () => posts;
// export { getPosts };  ->
export default getPosts;

export const getPostById = (id) => {
    return posts.find(post => post.id == id);
};