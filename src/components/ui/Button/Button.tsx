import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import type { LinkProps } from 'react-router-dom';
import { cn } from '@/utils';

export type ButtonVariant = 'accent' | 'accentElevated' | 'primaryOutline' | 'surfaceAccent';
export type ButtonSize = 'sm' | 'md' | 'lg';

type CommonProps = {
  children: ReactNode;
  className?: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  disabled?: boolean;
};

type ButtonAsButtonProps = CommonProps &
  Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'className' | 'children' | 'disabled'> & {
    to?: never;
    href?: never;
  };

type ButtonAsLinkProps = CommonProps &
  Omit<LinkProps, 'className' | 'children'> & {
    to: LinkProps['to'];
    href?: never;
  };

type ButtonAsAnchorProps = CommonProps &
  Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, 'className' | 'children' | 'href'> & {
    href: string;
    to?: never;
  };

export type ButtonProps = ButtonAsButtonProps | ButtonAsLinkProps | ButtonAsAnchorProps;

function isRouterLinkProps(p: ButtonProps): p is ButtonAsLinkProps {
  return (p as ButtonAsLinkProps).to !== undefined;
}

function isAnchorProps(p: ButtonProps): p is ButtonAsAnchorProps {
  return (p as ButtonAsAnchorProps).href !== undefined;
}

function buttonClasses({
  variant = 'accent',
  size = 'md',
}: {
  variant?: ButtonVariant;
  size?: ButtonSize;
}) {
  const base =
    'inline-flex items-center justify-center gap-2 rounded-[var(--radius)] font-semibold transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-60';

  const sizes: Record<ButtonSize, string> = {
    sm: 'px-4 py-2.5 text-sm',
    md: 'px-6 py-3.5 text-base',
    lg: 'px-8 py-4 text-lg',
  };

  const variants: Record<ButtonVariant, string> = {
    accent: 'bg-orange-500 text-white hover:bg-orange-600 focus-visible:outline-orange-500',
    accentElevated:
      'bg-orange-500 text-white shadow-[0_0.25rem_0.75rem_rgba(255,122,0,0.35)] hover:-translate-y-0.5 hover:bg-orange-600 hover:shadow-[0_0.5rem_1rem_rgba(255,122,0,0.45)] focus-visible:outline-orange-500',
    primaryOutline:
      'border-2 border-primary-600 bg-white text-primary-800 shadow-sm hover:-translate-y-0.5 hover:border-primary-700 hover:bg-primary-50 hover:text-primary-900 hover:shadow-md focus-visible:outline-primary-500',
    surfaceAccent:
      'bg-white text-orange-600 shadow-lg hover:bg-neutral-50 hover:shadow-xl focus-visible:outline-white',
  };

  return cn(base, sizes[size], variants[variant]);
}

export function Button(props: ButtonProps) {
  if (isRouterLinkProps(props)) {
    const { to, className, variant, size, disabled, onClick, ...linkRest } = props;
    const classes = cn(buttonClasses({ variant, size }), className);

    return (
      <Link
        to={to}
        className={classes}
        aria-disabled={disabled || undefined}
        tabIndex={disabled ? -1 : linkRest.tabIndex}
        onClick={(e) => {
          if (disabled) {
            e.preventDefault();
            e.stopPropagation();
            return;
          }
          onClick?.(e);
        }}
        {...linkRest}
      />
    );
  }

  if (isAnchorProps(props)) {
    const { href, className, variant, size, disabled, onClick, ...anchorRest } = props;
    const classes = cn(buttonClasses({ variant, size }), className);

    return (
      <a
        href={disabled ? undefined : href}
        className={classes}
        aria-disabled={disabled || undefined}
        tabIndex={disabled ? -1 : anchorRest.tabIndex}
        onClick={(e) => {
          if (disabled) {
            e.preventDefault();
            e.stopPropagation();
            return;
          }
          onClick?.(e);
        }}
        {...anchorRest}
      />
    );
  }

  const { className, variant, size, disabled, ...buttonRest } = props;
  const classes = cn(buttonClasses({ variant, size }), className);
  return <button className={classes} disabled={disabled} {...buttonRest} />;
}

