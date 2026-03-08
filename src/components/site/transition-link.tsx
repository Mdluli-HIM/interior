"use client";

import Link, { LinkProps } from "next/link";
import { useRouter } from "next/navigation";
import { MouseEvent, ReactNode } from "react";
import { usePageTransition } from "./transition-provider";

type TransitionLinkProps = LinkProps & {
  children: ReactNode;
  className?: string;
};

export function TransitionLink({
  href,
  children,
  className,
  ...props
}: TransitionLinkProps) {
  const router = useRouter();
  const { animateToPage } = usePageTransition();

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();

    animateToPage(() => {
      router.push(typeof href === "string" ? href : href.toString());
    });
  };

  return (
    <Link href={href} className={className} onClick={handleClick} {...props}>
      {children}
    </Link>
  );
}
