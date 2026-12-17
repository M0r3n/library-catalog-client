let token: string | undefined;
export const session = {
  get: () => token,
  set(value: string) { token = value },
  clear() { token = undefined }
};
