export type TLoginPayload = {
  email: string;
  password: string;
};

export type TRegisterPayload = {
  email: string;
  password: string;
};

export type TAuthUser = {
  sub: string;
  email: string;
};

export type TProfileResponse = {
  user: TAuthUser;
};

export type TCsrfResponse = {
  csrfToken: string;
};
