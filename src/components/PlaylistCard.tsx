
export const PlaylistCard = ({
  title,
  desc,
  img,
  url,
}: {
  title: string;
  desc: string;
  img: string,
  url: string;
  statusColor: string | undefined;
}) => {
  return (
    <div className="py-3 px-5">
      <a href={url} target="_blank" rel="noopener noreferrer">
        <div className="flex fex-row bg-card/85 backdrop-blur-sm border border-border hover:border-accent text-secondary outline-none transition-all  hover:-translate-y-1 active:translate-y-1  rounded-lg"
        >
          <div className="w-[6rem]">
            <img className="rounded-lg" src={img} alt="Playlist Cover" />
          </div>
          <div className="flex flex-wrap items-center overflow-hidden">

            <div className="mx-[1rem] mt-[0.5rem]">
              <p className="text-[1rem] font-bold">{title}</p>
              <p className="text-[0.95rem] text-muted-foreground">{desc}</p>
            </div>
          </div>
        </div>
      </a>
    </div>
  );
};
