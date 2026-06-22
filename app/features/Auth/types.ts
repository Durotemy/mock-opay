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

export type LoginProps = {
  phone: string;
  password: string;
};
