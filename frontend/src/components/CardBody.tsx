import type { ReactNode } from "react";

type CardBodyProps = {
  title: string;
  details: string;
  action?: ReactNode;
};

export function CardBody({ title, details, action }: CardBodyProps) {
  return (
    <div className="min-w-0 flex-1">
      <div className="flex items-start justify-between gap-2">
        <h3 className="text-[13.5px] font-semibold leading-snug text-brand-navy">{title}</h3>
        {action}
      </div>
      {details ? (
        <p className="mt-1.5 text-[12.5px] leading-relaxed text-brand-gray">{details}</p>
      ) : null}
    </div>
  );
}
