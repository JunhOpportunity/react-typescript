import type { User } from "../../types/user";

interface UserCardProps {
  user: User;
}

export default function UserCard({ user }: UserCardProps) {
  return (
    <div>
      <h2>{user.userNickname}</h2>
      <h3>{user.userJob}</h3>
      <p>{user.personInfo}</p>
      <div>{user.userBetaTester ? "베타테스터" : "일반사용자"}</div>
    </div>
  );
}
