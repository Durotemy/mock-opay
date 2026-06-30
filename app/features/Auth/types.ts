export interface User {
  name: string;
  nickName: string;
  email: string;
  gender: string;
}

export type ProfileStep1 = {
  name: string;
  email: string;
  gender: string;
};

export type ProfileStep2 = {
  phone: string;
  address: string;
  password: string;
};

export type RegisterDTO = {
  name: string;
  email: string;
  gender: string;
  phone: string;
  address: string;
  password: string;
};

export type RegisterResponse = {
  userId: string;
  message: string;
};

export type LoginProps = {
  phone: string;
  password: string;
};

export type UserResponse = {
  _id: string;
  __v: string;
  address: string;
  balance: number;
  createdAt: Date;
  email: string;
  phone: string;
  phoneNumber?: string;
  gender: string;
  name: string;
  updatedAt: string;
};
export type LoginResponse = {
  token: string;
  user: UserResponse;
};
