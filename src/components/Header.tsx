import React from "react";

type HeaderProps = {
  title: string;
};
const Header: React.FC<HeaderProps> = ({ title }) => {
  return <h1 className="text-center my-5">{title}</h1>;
};

export default Header;
