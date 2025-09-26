import { useQuery } from "@tanstack/react-query";
import { Select } from "antd";
import { getRoles, withDelay } from "../../services/user-roles-service";
import type { IRoles } from "../../types/user-roles";
import type { DefaultOptionType } from "antd/es/select";

type P = {
  onChange: (value: never[]) => void;
  defaultValue: never[];
  options?: IRoles[];
  isLoading?: boolean
};
export const RolesSelect: React.FC<P> = ({ onChange, defaultValue, options, isLoading = false }) => {
  const rolesToOpts = (roles?: IRoles[]): DefaultOptionType[] =>
    (roles || []).map((el) => ({
      label: el.name,
      value: el.id,
    }));

  if (isLoading) return <span>loading...</span>;

  return (
    <Select
      mode="multiple"
      size="small"
      options={rolesToOpts(options)}
      style={{ width: "100%" }}
      defaultValue={defaultValue}
      onChange={onChange}
    />
  );
};
