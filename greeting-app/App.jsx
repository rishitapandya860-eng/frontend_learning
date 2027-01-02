import UserList from "./UserList";
import PostList from "./PostList";

export default function App() {
  return (
    <>
      <h2>Users</h2>
      <UserList />
      <h2>Posts</h2>
      <PostList />
    </>
  );
}