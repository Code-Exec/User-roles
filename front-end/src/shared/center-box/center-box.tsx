import "./center-box.css";
export const CenterBox: React.FC<{
  children: React.ReactNode | React.ReactNode[];
}> = ({ children }) => {
  return <div className="center-box">{children}</div>;
};
