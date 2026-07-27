export interface User {
  createdAt: string;
  emailVer: boolean;
  personInfo: string;
  profileImgUrl: string;
  userBetaTester: boolean;
  userDisplayName: string;
  userEmail: string;
  userId: string;
  userJob: string;
  userNickname: string;
  role: "ADMIN" | "USER";
};
