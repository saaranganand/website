import Image, { type StaticImageData } from "next/image";
import { twMerge } from "tailwind-merge";

type ToolboxItem = {
  title: string;
  icon: StaticImageData;
  href?: string;
};

const itemClassName =
  "inline-flex items-center gap-4 py-2 px-3 border border-white/10 rounded-lg transition-colors duration-200 hover:bg-white/5";

const Item = ({ item, hidden }: { item: ToolboxItem; hidden: boolean }) => {
  const content = (
    <>
      {/* Logos are plain files, so each downloads once and is cached; the
          filter draws any logo as a white silhouette, whatever its colours.
          Loaded eagerly: lazy images inside the clipped strip would only
          start loading as they slide into view. */}
      <Image
        src={item.icon}
        alt=""
        loading="eager"
        fetchPriority="low"
        className="size-10 object-contain brightness-0 invert opacity-70"
      />
      <span className="font-semibold">{item.title}</span>
    </>
  );

  return item.href ? (
    <a
      href={item.href}
      target="_blank"
      rel="noopener noreferrer"
      tabIndex={hidden ? -1 : undefined}
      className={itemClassName}
    >
      {content}
    </a>
  ) : (
    <div className={itemClassName}>{content}</div>
  );
};

export const ToolboxItems = ({
  items,
  className,
  itemsWrapperClassName,
  decorative = false,
}: {
  items: ToolboxItem[];
  className?: string;
  itemsWrapperClassName?: string;
  /** A visual repeat of another row: hidden from screen readers and the tab order */
  decorative?: boolean;
}) => {
  return (
    <div
      className={twMerge(
        "group flex [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]",
        className,
      )}
      aria-hidden={decorative || undefined}
    >
      <div
        className={twMerge(
          "flex flex-none py-2",
          itemsWrapperClassName,
          "group-hover:[animation-play-state:paused]",
        )}
      >
        {/* The strip scrolls by half its width, so a second copy makes the
            loop seamless. Only the first copy is exposed to assistive tech. */}
        {[false, true].map((isCopy) => (
          <div
            key={String(isCopy)}
            className="flex flex-none gap-6 pr-6"
            aria-hidden={(isCopy && !decorative) || undefined}
          >
            {items.map((item) => (
              <Item key={item.title} item={item} hidden={isCopy || decorative} />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};
