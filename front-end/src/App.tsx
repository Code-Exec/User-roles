import { ConfigProvider } from "antd";
import { UserRolesPage } from "./pages/user-roles";

function App() {
  return (
    <ConfigProvider>
      <UserRolesPage />
    </ConfigProvider>
  );
}

export default App;
