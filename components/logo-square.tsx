import clsx from "clsx";
import LogoIcon from "./icons/logo";

export default function LogoSquare({ size }: { size?: "sm" | undefined }) {
  return (
    <div
      className={clsx("flex flex-none items-center justify-center", {
        "h-[40px] w-[40px]": !size,
        "h-[30px] w-[30px]": size === "sm",
      })}
    >
      <LogoIcon size={size === "sm" ? 24 : 32} />
    </div>
  );
}
