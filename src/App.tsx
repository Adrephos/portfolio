import './App.css';
import { useLanyardWS } from "use-lanyard";
import { Discord } from "./components/Discord"
import { Footer } from "./components/Footer"
import { Projects } from "./components/Projects"
import { Playlists } from "./components/Playlists"
import { About } from "./components/About";
import { TopBar } from "./components/TopBar";
import Dither from "../components/Dither"

const DISCORD_ID = "432958582536011777";

export const App = () => {
  const data = useLanyardWS(DISCORD_ID);
  const statusColor =
    data && data.discord_status === "online"
      ? "#5ee6a8"
      : data && data.discord_status === "idle"
        ? "#ffc46b"
        : data && data.discord_status === "dnd"
          ? "#ff6b9a"
          : "#4a3b66"

  return (
    <div className="flex flex-col h-dvh w-auto gap-5 md:gap-0 lg:h-screen sm:flex-col">
      <div className="fixed inset-0 -z-10 opacity-60">
        <Dither
          waveColor="#a500c9"
          backgroundColor="#120f17"
          ditherMode="bayer2"
          colorNum={16}
          pixelSize={2}
          waveSpeed={0.05}
          waveFrequency={3}
          waveAmplitude={0.3}
          mouseEffect="erase"
          mouseRadius={0.3}
          palette={[]}
          scale={1}
          contrast={0.5}
          brightness={0}
          mouseStrength={1}
          trail={0.5}
          enableMouseInteraction
          clickRipple
          intro
          disableAnimation={false}
        />
      </div>
      <div className="border-b-2">
        <TopBar />
      </div>
      <div className="flex flex-wrap flex-row-reverse h-full justify-around">
        <div className="flex flex-col p-5 lg:w-2/5 lg:border-l-2 items-center justify-center h-auto">
          <About statusColor={statusColor} />
          <Discord lanyard={data} statusColor={statusColor} />
        </div>
        <div className="flex flex-col lg:w-3/5 py-0 px-5 items-center justify-around h-auto">
          <Projects statusColor={statusColor} />
          <Playlists statusColor={statusColor} />
          <Footer lanyard={data} />
        </div>
      </div>
    </div>
  );
}

export default App;
