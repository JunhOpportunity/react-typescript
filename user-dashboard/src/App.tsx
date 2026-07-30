import { useState } from "react";
import "./App.css";
import { user } from "./api/mock";
import type { User } from "./types/user";
import UserCard from "./components/user/UserCard";
import { useQuery } from "@tanstack/react-query";
import { useUsers } from "./hooks/useUsers";
import { useForm } from "react-hook-form";

type Post = {
  userId: number;
  id: number;
  title: string;
  body: string;
};

type LoginForm = {
  email: string;
  password: string;
};

function App() {

  const { data, isLoading, error } = useUsers();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<LoginForm>();

  console.log("query", data);

  const onSubmit = (data:LoginForm) => {
    console.log("onsubmit", data);
    reset();
  };

  return (
    <div>
      {user.map((data) => (
        <UserCard user={data} />
      ))}
      <form onSubmit={handleSubmit(onSubmit)}>
        <input
          type="email"
          placeholder="이메일"
          {...register("email", {
            required: "이메일을 입력해주세요.",
          })}
        />
        {errors.email && <p>{errors.email.message}</p>}
        <input
          placeholder="비밀번호"
          type="password"
          {...register("password", {
            required: "비밀번호를 입력해주세요.",
            minLength: {
              value: 8,
              message: "8자 이상 입력해주세요.",
            },
          })}
        />
        {errors.password && <p>{errors.password.message}</p>}
        <button>회원가입</button>
      </form>
      {isLoading && <div>Loading</div>}
      {data &&
        data.map((post) => {
          return <div>{post.title}</div>;
        })}
    </div>
  );
}

export default App;