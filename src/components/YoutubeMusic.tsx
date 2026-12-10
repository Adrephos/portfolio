import { Types } from "use-lanyard";

function shortString(str: string) {
  return str.length <= 41 ? str : str.slice(0, 39) + "..."
}

export const YoutubeMusic = ({
  lanyard,
}: {
  lanyard: Types.Presence | undefined;
}) => {
  const ytMusic = lanyard?.activities.find(
    (activity) => activity.type === 2 && activity.name.startsWith("YouTube")
  )

  const cover =
    ytMusic?.assets?.large_image?.startsWith(
      "mp:external"
    )
      ? ytMusic.assets!.large_image!.replace(
        /mp:external\/([^]*)\/(http[s])/g,
        "$2:/"
      )
      : ytMusic?.assets?.large_image?.startsWith(
        "mp:attachments"
      ) ? ytMusic.assets!.large_image!.replace(
        /mp:attachments\/([^]*)\/([^]*)/g,
        "https://cdn.discordapp.com/attachments/$1/$2"
      ) : `https://cdn.discordapp.com/app-assets/${ytMusic?.application_id}/${ytMusic?.assets?.large_image}.webp`;

  const trackUrl =
    (ytMusic as { details_url?: string } | undefined)?.details_url ??
    `https://music.youtube.com/search?q=${encodeURIComponent(
      `${ytMusic?.details ?? ""} ${ytMusic?.state?.replace(/^by /, "") ?? ""}`
    )}`;

  return ytMusic ? (
    <div
      className="flex h-[8rem] max-w-[90%] sm:max-w-[23rem] items-center justify-center rounded-lg">
      <a
        href={trackUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Open ${ytMusic.details} on YouTube Music`}
        className="group relative mr-3 cursor-pointer h-[5.5rem] w-[5.5rem] shrink-0"
      >
        <div
          aria-hidden="true"
          className="absolute inset-1 transition-transform duration-500 ease-out group-hover:-translate-y-[65%]"
        >
          <div className="flex h-full w-full items-center justify-center rounded-full ring-1 ring-accent/40 bg-[repeating-radial-gradient(circle,#0b0910_0_2px,#2a2236_2px_3px)] group-hover:animate-[spin_3s_linear_infinite] motion-reduce:animate-none">
            <img src={cover} alt="" referrerPolicy="no-referrer" className="h-2/5 w-2/5 rounded-full object-cover" />
          </div>
        </div>
        <img
          src={cover}
          alt="activity"
          referrerPolicy="no-referrer"
          className="relative h-full w-full rounded-lg object-cover transition duration-500 group-hover:scale-105 group-hover:shadow-[0_0_24px] group-hover:shadow-accent/50"
        />
      </a>

      <div className="flex flex-col overflow-hidden text-secondary">
        <p className="text-[0.9rem] font-bold text-accent">
          Listening to YouTube Music...
        </p>
        <p className="text-[0.8rem] font-bold">{shortString(ytMusic.details!)}</p>
        <p className="text-[0.8rem]">{
          ytMusic.state?.startsWith("by") ?
            shortString(ytMusic.state) :
            "by " + shortString(ytMusic.state!)
        }</p>
      </div>
    </div >
  ) : (
    <div className="flex h-[6.25rem] w-[18.75rem] items-center rounded-lg p-2 text-center">
      <p className="text-secondary">
        I'm not listening to anything right now
      </p>
    </div>
  );
};
