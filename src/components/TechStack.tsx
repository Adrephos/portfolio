
import {
  GoIcon,
  PythonIcon,
  RustIcon,
  NixIcon,
} from "./Icons";
import { TechCard } from "./TechCard";

export const TechStack = () => {
  return (
    <div className="m-[20px] flex gap-[15px] max-w-[500px] flex-col justify-center">
      <TechCard
        name="Go"
        desc="Services and APIs"
        icon={<GoIcon />}
        url="https://go.dev/"
      />
      <TechCard
        name="Python"
        desc="Automation, scripts and web apps"
        icon={<PythonIcon />}
        url="https://www.python.org/"
      />
      <TechCard
        name="Rust"
        desc="Fast, reliable systems tools"
        icon={<RustIcon />}
        url="https://www.rust-lang.org/"
      />
      <TechCard
        name="Nix"
        desc="Reproducible builds and environments"
        icon={<NixIcon />}
        url="https://nixos.org/"
      />
    </div>
  );
};
