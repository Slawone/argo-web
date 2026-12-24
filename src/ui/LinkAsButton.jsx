import { cn } from "@/utils"

export const LinkAsButton = ({
  href = '',
  target = '_blank',
  children,
  className = "",
}) => {
  return (
    <a
      className={cn(
        "px-5 py-1 bg-[#ededed] border-transparent text-[#0a0a0a] hover:bg-[#ccc] flex items-center justify-center gap-2 rounded-full border border-solid md:hover:scale-110 transition-all font-sans cursor-pointer",
        className
      )}
      href={href}
      target={target}
    >
      {children}
    </a>
  );
}