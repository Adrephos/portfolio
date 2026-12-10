import { Link } from "react-router-dom";

export const ProjectCard = ({
  title,
  desc,
  color,
  lang,
  url,
}: {
  title: string;
  desc: string;
  color: string;
  lang: string;
  url: string;
  statusColor: string | undefined;
}) => {

  const cardClassName = "flex h-full flex-col overflow-hidden rounded-lg bg-card/85 backdrop-blur-sm border border-border hover:border-accent text-secondary outline-none transition-all  hover:-translate-y-1 active:translate-y-1";
  const cardProps = {
    className: cardClassName,
  };

  const content = (
    <>
      <div className="mx-[1rem] mt-[0.5rem]">
        <p className="text-[1rem] font-bold">{title}</p>
        <p className="text-[0.95rem] text-muted-foreground">{desc}</p>
      </div>
      <div className="mx-[1rem] mt-auto flex flex-row items-center py-[0.5rem]">
        <div
          className="mr-[0.5rem] h-[0.7rem] w-[0.7rem] rounded-full"
          style={{ backgroundColor: color }}
        ></div>
        <p className="text-[0.8rem]">{lang}</p>
      </div>
    </>
  );

  const isInternal = url.startsWith("/");

  return isInternal ? (
    <Link to={url} {...cardProps}>
      {content}
    </Link>
  ) : (
    <a href={url} target="_blank" rel="noopener noreferrer">
      <div {...cardProps}>{content}</div>
    </a>
  );
};
