import { CenterBox } from "../shared/center-box/center-box";
import { UserRolesTab } from "../components/user-roles-tab/user-roles-tab";
type P = {};
export const UserRolesPage: React.FC<P> = () => {
  return (
    <CenterBox>
      <UserRolesTab />
    </CenterBox>
  );
};
