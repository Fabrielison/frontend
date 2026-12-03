export const getToken = () =>
  document.cookie.match(/(?:^|; )token=([^;]*)/)?.[1];

export const setSession = (token: string) => {
  document.cookie = `token=${token}; path=/; max-age=3600; samesite=lax`;
};

export const clearSession = () => {
  document.cookie = "token=; path=/; max-age=0";
};
