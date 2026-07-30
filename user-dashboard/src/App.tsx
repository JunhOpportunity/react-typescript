import { useState } from "react";
import "./App.css";
import { user } from "./api/mock";
import type { User } from "./types/user";
import UserCard from "./components/user/UserCard";
import { useQuery } from "@tanstack/react-query";
import { useUsers } from "./hooks/useUsers";

type Post = {
  userId: number;
  id: number;
  title: string;
  body: string;
}

function App() {
  // const {data, isLoading} = useQuery<Post[]>({
  //   queryKey: ["test"],
  //   queryFn: async () => {
  //     const res = await fetch("https://jsonplaceholder.typicode.com/posts")
  //     const data = await res.json()
  //     if(!res.ok) {
  //       throw new Error('에러 발생')
  //     }
  //     return data
  //   }
  // })

  const {data, isLoading, error} = useUsers();

  console.log("query", data)

  return (
    <div>
      {user.map((data) => (
        <UserCard user={data} />
      ))}
      {isLoading && <div>Loading</div>}
      {data && data.map((post) => {
        return <div>{post.title}</div>
      })}
    </div>
  );
}

export default App;
