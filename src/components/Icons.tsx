import type { ReactNode } from "react";

function Icon({ children, fill = "none" }: { children: ReactNode; fill?: string }) {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill={fill} stroke="currentColor" strokeWidth="1.3" aria-hidden>
      {children}
    </svg>
  );
}

export const SearchIcon = () => <Icon><circle cx="11" cy="11" r="6.5" /><path d="m16 16 4.5 4.5" /></Icon>;
export const BagIcon = () => <Icon><path d="M5 8h14l-1 12H6L5 8Z" /><path d="M9 10V7a3 3 0 0 1 6 0v3" /></Icon>;
export const HeartIcon = ({ filled = false }: { filled?: boolean }) => (
  <Icon fill={filled ? "currentColor" : "none"}><path d="M12 20S4 15.2 4 9.4A4.2 4.2 0 0 1 12 7a4.2 4.2 0 0 1 8 2.4C20 15.2 12 20 12 20Z" /></Icon>
);
export const MenuIcon = () => <Icon><path d="M3 8h18M3 16h18" /></Icon>;
export const CloseIcon = () => <Icon><path d="m6 6 12 12M18 6 6 18" /></Icon>;
export const CashIcon = () => <Icon><path d="M3 7h18v10H3V7Z" /><circle cx="12" cy="12" r="2.5" /><path d="M6 10v4M18 10v4" /></Icon>;
export const BankIcon = () => <Icon><path d="M3 9.5 12 4l9 5.5H3ZM5.5 12v5M10 12v5M14 12v5M18.5 12v5M3 20h18" /></Icon>;
export const CardIcon = () => <Icon><rect x="3" y="5.5" width="18" height="13" rx="2" /><path d="M3 10h18M6.5 15h4" /></Icon>;
