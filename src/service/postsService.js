let posts = [];
let idCounter = 1;

export const getAllPosts = () => {
  return posts.sort((a, b) => b.createdAt - a.createdAt);
};

export const createPost = (text) => {
  const newPost = {
    id: idCounter++,
    text,
    likes: 0,
    dislikes: 0,
    comments: [],
    createdAt: Date.now(),
  };
  posts.push(newPost);
  return newPost;
};

export const likePost = (id) => {
  const post = posts.find((p) => p.id === Number(id));
  if (!post) return null;
  post.likes++;
  return post;
};

export const dislikePost = (id) => {
  const post = posts.find((p) => p.id === Number(id));
  if (!post) return null;
  post.dislikes++;
  return post;
};

export const addComment = (id, text) => {
  const post = posts.find((p) => p.id === Number(id));
  if (!post) return null;
  const comment = { id: post.comments.length + 1, text };
  post.comments.push(comment);
  return post;
};
