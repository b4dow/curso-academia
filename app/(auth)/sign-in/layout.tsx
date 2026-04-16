import { ReactNode } from "react";

interface Props {
  children: ReactNode;
}

const AuthLayout = ({ children }: Props) => {
  return (
    <div className="w-full h-screen ">
      <div className="flex h-full  w-full items-center justify-center">
        <div className="absolute top-0 left-0 w-full h-full bg-linear-to-r from-amber-200 to-yellow-400 z-[-1]" />
        {children}
      </div>
    </div>
  );
};

export default AuthLayout;
