import { useQuery } from "@tanstack/react-query";
import { Alert, Card, message, Table } from "antd";
import {
  getRoles,
  getUsers,
  setRoles,
  withDelay,
} from "../../services/user-roles-service";
import type { IRoles, IUserRoles } from "../../types/user-roles";
import { Spiner } from "../spiner/spiner";
import { RolesSelect } from "../roles-select/roles-select";
import { useCallback } from "react";
import "./user-roles-tab.css";

export const UserRolesTab: React.FC = () => {
  const { data, isLoading, isError, error, refetch } = useQuery({
    queryKey: ["users"],
    queryFn: () => withDelay<IUserRoles[]>(getUsers, 1000),
  });

  const { data: dataRoles, isLoading: isLoadingRoles } = useQuery({
    queryKey: ["roles"],
    queryFn: () => withDelay<IRoles[]>(getRoles, 2000),
  });

  const [messageApi, contextHolder] = message.useMessage();

  const setRolesToUser = useCallback((userId: number, rolesIds: number[]) => {
    setRoles(userId, rolesIds)
      .then(() => {
        refetch();
        messageApi.success("Changes saved");
      })
      .catch((error) => {
        messageApi.error("Saving failed! - " + error.message);
      });
  }, []);

  if (isError) return <Alert type="error" message={error.message} />;
  if (isLoading) return <Spiner label="Loading..." size="large" />;

  return (
    <>
      {contextHolder}
      <Card title="User roles" size="small">
        <Table
          className="ur-table"
          key={"ur-tab"}
          bordered
          size="small"
          columns={[
            {
              title: "ID",
              dataIndex: "id",
              key: "id",
              hidden: true,
            },
            {
              title: "Name",
              dataIndex: "name",
              key: "id",
              width: 150,
            },
            {
              title: "Email",
              dataIndex: "email",
              key: "id",
              width: 150,
            },
            {
              title: "Roles",
              dataIndex: "roles",
              key: "id",
              width: 300,
              render: (value, record) => {
                return (
                  <RolesSelect
                    key={`rs-${record.id}`}
                    options={dataRoles}
                    isLoading={isLoadingRoles}
                    onChange={(value) => setRolesToUser(record.id, value)}
                    defaultValue={value?.map((el: IRoles) => el.id)}
                  />
                );
              },
              filterMultiple: true,
              filters: dataRoles?.map((el) => ({
                text: el.name,
                value: el.id,
              })),
              onFilter: (value, record) => {
                const ids = record.roles.map((el) => el.id);
                return ids.includes(value as number);
              },
              filterIcon: <span>Filter</span>,
            },
          ]}
          dataSource={data}
          pagination={false}
        />
      </Card>
    </>
  );
};
