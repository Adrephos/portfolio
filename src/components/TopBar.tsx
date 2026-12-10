import {
  DiscordIcon,
  GitHubIcon,
  SteamIcon,
  LinkedInIcon,
} from "./Icons";

export const TopBar = () => {
  return (
    <div className="flex flex-wrap items-center justify-center py-3 px-5 sm:justify-between md:px-10">
      <div className="flex justify-center items-center gap-5 p-2 sm:p-0">
        <img
          src="https://github.com/adrephos.png"
          alt="avatar"
          className="h-[3.5rem] w-[3.5rem] rounded-lg"
        />
      </div>
      <div className="flex items-center gap-5 p-2 sm:p-0">
        <a
          className="font-bold text-secondary hover:text-accent"
          href="https://blog.adrephos.com"
          target="_blank"
          rel="noopener noreferrer"
        >
          Blog
        </a>
        <a
          href="https://discord.com/users/432958582536011777"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:-translate-y-1 active:translate-y-1 hover:scale-110 active:scale-90 transition-all"
        >
          <DiscordIcon />
        </a>
        <a
          href="https://github.com/Adrephos"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:-translate-y-1 active:translate-y-1 hover:scale-110 active:scale-90 transition-all"
        >
          <GitHubIcon />
        </a>
        <a
          href="https://steamcommunity.com/id/adrephos"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:-translate-y-1 active:translate-y-1 hover:scale-110 active:scale-90 transition-all"
        >
          <SteamIcon />
        </a>
        <a
          href="https://www.linkedin.com/in/adrephos/"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:-translate-y-1 active:translate-y-1 hover:scale-110 active:scale-90 transition-all"
        >
          <LinkedInIcon />
        </a>
      </div>
    </div>
  );
};
