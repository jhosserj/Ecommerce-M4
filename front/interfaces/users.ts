export interface User extends UserLoginData {
  email: string;
  password: string;
  name: string;
  address: string;
  phone: string;
}

export interface UserLoginData {
    email: string;
    password: string;
}
