import { Spin } from "antd";

type P = {
  label: string;
  size?: "small" | "large" | "default";
};
export const Spiner: React.FC<P> = ({ label, size = "default" }) => {
  return (
    <Spin tip={label} size={size}>
      <div
        style={{
          padding: 50,
          background: "rgba(0, 0, 0, 0.05)",
          borderRadius: 4,
        }}
      />
    </Spin>
  );
};
