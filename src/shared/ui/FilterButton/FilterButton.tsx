import { classNames } from "shared/lib/classNames/classNames";
import cls from "./FilterButton.module.scss";

interface FilterButtonProps {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}

export const FilterButton = ({
  active,
  onClick,
  children,
}: FilterButtonProps) => {
  return (
    <button
      onClick={onClick}
      className={classNames(cls.button, { [cls.active]: active }, [])}
    >
      {children}
    </button>
  );
};
