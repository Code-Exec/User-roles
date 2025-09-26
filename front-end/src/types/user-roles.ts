export interface IRoles {
  id: number;
  name: string;
}
export interface IUserRoles {
  id: number;
  name: string;
  email: string;
  roles: IRoles[];
}
