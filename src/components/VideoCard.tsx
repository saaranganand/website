"use client";

import Image, { type StaticImageData } from "next/image";
import { useState } from "react";
import { PlayIcon } from "@/components/icons";
import { Card } from "@/components/Card";
import { MEDIA_SIZES } from "@/components/MediaCard";
import { useIsFrontCard } from "@/components/SwapStack";

/**
 * A YouTube video in a 16:9 card, shown as its thumbnail with a play button.
 * YouTube's player (and its scripts and cookies) only load once someone
 * presses play.
 */
export const VideoCard = ({
  youtubeId,
  title,
  thumbnail,
}: {
  youtubeId: string;
  title: string;
  thumbnail: StaticImageData;
}) => {
  const isFront = useIsFrontCard();
  const [playing, setPlaying] = useState(false);

  // Stop the video when its card is sent to the back
  const [wasFront, setWasFront] = useState(isFront);
  if (wasFront !== isFront) {
    setWasFront(isFront);
    if (!isFront) setPlaying(false);
  }

  return (
    <Card className="size-full">
      {playing ? (
        <iframe
          // Focus the player as it appears, so keyboard users can control it
          ref={(el) => el?.focus()}
          src={`https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&rel=0`}
          title={title}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
          className="absolute inset-0 size-full"
        />
      ) : (
        <button
          type="button"
          aria-label={`Play ${title}`}
          onClick={() => setPlaying(true)}
          className="group absolute inset-0 cursor-pointer"
        >
          <Image src={thumbnail} alt="" fill sizes={MEDIA_SIZES} className="object-cover" />
          <span className="absolute inset-0 grid place-items-center bg-gray-950/20 transition-colors group-hover:bg-transparent">
            <span className="grid size-14 place-items-center rounded-full bg-white text-gray-900 shadow-lg transition-transform group-hover:scale-110 group-focus-visible:ring-4 group-focus-visible:ring-emerald-300 motion-reduce:transition-none">
              <PlayIcon className="size-6 translate-x-0.5" />
            </span>
          </span>
        </button>
      )}
    </Card>
  );
};
