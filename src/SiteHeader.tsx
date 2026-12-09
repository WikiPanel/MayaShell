import {
  mainNav,
  shopAction,
  type HeaderAction,
  type ShellLink,
} from "./data.js";
import {
  CloseIcon,
  HeadphonesIcon,
  MenuIcon,
  ShoppingBagIcon,
  UserIcon,
} from "./icons.js";
import {
  PlainLink,
  SupportTrigger,
  cx,
  type LinkComponent,
  type SupportControl,
} from "./links.js";
import { Logo } from "./Logo.js";

export interface SiteHeaderProps {
  /** The page's path, to mark the menu item it belongs to. */
  currentPath?: string | undefined;
  nav?: readonly ShellLink[] | undefined;
  homeHref?: string | undefined;
  /** The main button: «خرید اشتراک» by default, «پنل کاربری» in the shop. */
  action?: HeaderAction | undefined;
  /**
   * A quieter button before the main one, such as the site's «پنل کاربری»
   * (`panelAction`); none by default.
   */
  secondaryAction?: HeaderAction | null | undefined;
  /**
   * How «پشتیبانی آنلاین» opens support; `null` leaves it out of the header
   * (the menu still has «پشتیبانی»).
   */
  support?: SupportControl | null | undefined;
  linkComponent?: LinkComponent | undefined;
}

const actionIcons = { bag: ShoppingBagIcon, user: UserIcon };

/**
 * The site's header. The menu shows from tablet width up; up to lg it is
 * compact and the support control gives way (the menu has «پشتیبانی»), and up
 * to xl that control shows only its icon. The secondary button shows only its
 * icon on tablets, and below xl too when support is shown. Phones get a menu
 * button: a <details>, so it works without JavaScript; it holds the secondary
 * button and support too.
 */
export function SiteHeader({
  currentPath = "",
  nav = mainNav,
  homeHref = "/",
  action = shopAction,
  secondaryAction = null,
  support = {},
  linkComponent: Link = PlainLink,
}: SiteHeaderProps) {
  const isActive = (href: string) =>
    href === "/" ? currentPath === "/" : currentPath.startsWith(href);
  const ActionIcon = actionIcons[action.icon ?? "bag"];
  const SecondaryIcon = actionIcons[secondaryAction?.icon ?? "bag"];

  return (
    <header className="sticky top-0 z-40 border-b border-shell-surface-border/80 bg-shell-page/85 backdrop-blur-xl">
      <div className="mx-auto flex h-18 w-full max-w-[74rem] items-center gap-3 px-4 sm:px-6 lg:gap-6">
        {/* A flex box, not a line of text: a line box would leave room for
            descenders under the logo and push it above the menu. */}
        <Link href={homeHref} className="flex shrink-0">
          <Logo />
          <span className="sr-only">، صفحه اصلی</span>
        </Link>

        <nav aria-label="منوی اصلی" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className="rounded-shell-xl px-2 py-2 text-shell-sm font-medium whitespace-nowrap text-shell-ink-secondary transition-colors hover:bg-shell-accent-subtle hover:text-shell-accent aria-[current=page]:bg-shell-accent-soft aria-[current=page]:font-bold aria-[current=page]:text-shell-accent-strong lg:px-3.5 lg:text-[0.95rem]"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="ms-auto flex items-center gap-2">
          {support && (
            <SupportTrigger
              support={support}
              className="hidden min-h-11 cursor-pointer items-center gap-2 rounded-shell-xl px-3 font-medium whitespace-nowrap text-shell-ink-secondary hover:text-shell-accent sm:inline-flex md:hidden lg:inline-flex"
            >
              <HeadphonesIcon size={19} />
              <span className="lg:max-xl:sr-only">پشتیبانی آنلاین</span>
            </SupportTrigger>
          )}
          {secondaryAction && (
            <Link
              href={secondaryAction.href}
              className={cx(
                "hidden min-h-11 items-center justify-center gap-2 rounded-shell-2xl border border-shell-surface-border-strong bg-shell-surface text-[0.95rem] font-bold whitespace-nowrap text-shell-ink transition-colors duration-200 hover:border-shell-accent-border hover:bg-shell-accent-subtle sm:inline-flex md:max-lg:px-2.5",
                support ? "px-3 xl:px-4" : "px-4",
              )}
            >
              <SecondaryIcon size={18} />
              <span
                className={support ? "max-xl:sr-only" : "md:max-lg:sr-only"}
              >
                {secondaryAction.label}
              </span>
            </Link>
          )}
          {/* With a secondary button the tablet menu leaves no room for the
              main button's icon; it shows again from lg. */}
          <Link
            href={action.href}
            className={cx(
              "inline-flex min-h-11 items-center justify-center gap-2 rounded-shell-2xl bg-shell-accent px-4 max-[370px]:px-3 text-[0.95rem] font-bold whitespace-nowrap text-shell-on-accent shadow-shell-cta transition-colors duration-200 hover:bg-shell-accent-hover lg:px-5",
              secondaryAction ? "md:max-lg:px-3" : undefined,
            )}
          >
            <ActionIcon
              size={18}
              className={cx(
                "max-[370px]:hidden",
                secondaryAction ? "md:max-lg:hidden" : undefined,
              )}
            />
            {action.label}
          </Link>

          <details className="group relative md:hidden">
            <summary
              aria-label="منو"
              className="flex size-11 cursor-pointer list-none items-center justify-center rounded-shell-xl border border-shell-surface-border bg-shell-surface text-shell-ink [&::-webkit-details-marker]:hidden"
            >
              <span className="group-open:hidden">
                <MenuIcon size={22} />
              </span>
              <span className="hidden group-open:block">
                <CloseIcon size={22} />
              </span>
            </summary>
            <nav
              aria-label="منوی موبایل"
              className="absolute end-0 top-14 w-64 rounded-shell-3xl border border-shell-surface-border bg-shell-surface p-2 shadow-shell-raised"
            >
              <ul>
                {nav.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={isActive(item.href) ? "page" : undefined}
                      className="flex min-h-12 items-center rounded-shell-2xl px-4 font-medium text-shell-ink-secondary hover:bg-shell-accent-subtle aria-[current=page]:bg-shell-accent-soft aria-[current=page]:font-bold aria-[current=page]:text-shell-accent-strong"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
                {secondaryAction && (
                  <li className="mt-1 border-t border-shell-surface-border pt-1 sm:hidden">
                    <Link
                      href={secondaryAction.href}
                      className="flex min-h-12 items-center gap-2 rounded-shell-2xl px-4 font-medium text-shell-accent hover:bg-shell-accent-subtle"
                    >
                      <SecondaryIcon size={19} />
                      {secondaryAction.label}
                    </Link>
                  </li>
                )}
                {support && (
                  <li
                    className={
                      secondaryAction
                        ? "sm:hidden"
                        : "mt-1 border-t border-shell-surface-border pt-1 sm:hidden"
                    }
                  >
                    <SupportTrigger
                      support={support}
                      className="flex min-h-12 w-full cursor-pointer items-center gap-2 rounded-shell-2xl px-4 font-medium text-shell-accent hover:bg-shell-accent-subtle"
                    >
                      <HeadphonesIcon size={19} />
                      پشتیبانی آنلاین
                    </SupportTrigger>
                  </li>
                )}
              </ul>
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}
