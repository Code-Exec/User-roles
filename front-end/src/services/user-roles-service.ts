import axios from "axios";

const { VITE_API_URL } = import.meta.env;

export function withDelay<T>(fn: Function, delay: number) {
  return new Promise<T>((resolve, reject) =>
    setTimeout(async () => {
      try {
        resolve(await fn());
      } catch (error) {
        reject(error);
      }
    }, delay)
  );
}

export async function getUsers() {
  const resp = await axios.get(VITE_API_URL + "/users");
  return resp.data;
}

export async function getRoles() {
  const resp = await axios.get(VITE_API_URL + "/roles");
  return resp.data;
}

export async function setRoles(userId: number, rolesIds: number[]) {
  await axios.patch(`${VITE_API_URL}/users/${userId}/roles`, {
    rolesIds,
  });
}
