import { TechStack } from "./TechStack";

export const About = ({ statusColor }: { statusColor: string | undefined }) => {
  const today = new Date();
  const ageMillis = today.getTime() - new Date('2003-12-19').getTime();
  const age = Math.floor(ageMillis / 31556952000);


  return (
    <div className="text-secondary items-center">
      <h1 className="text-5xl font-bold">J.Esteban</h1>
      <p className="mt-1 text-xl font-bold text-accent">Security developer</p>
      <p className="mt-1 text-sm text-muted-foreground">
        Computer Science graduate · {age} · Español, English &amp; <span lang="ja">日本語</span>
      </p>
      <p className="mt-5 max-w-[34rem]">
        I work with Linux and high performance computing. Outside work, I enjoy
        video games, music and learning new things.
      </p>
      <p className="mt-6">Technologies I commonly use:</p>
      <TechStack statusColor={statusColor} />
      <br />
    </div>
  );
};
