import { useState } from "react";
import "./App.css";
import { user } from "./api/mock";
import type { User } from "./types/user";
import UserCard from "./components/user/UserCard";

function App() {
  const [count, setCount] = useState<User[]>([]);

  return (
    <div>
      {user.map((data) => (
        <UserCard user={data} />
      ))}
    </div>
  );
}

export default App;
