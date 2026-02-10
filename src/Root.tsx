import "./index.css";
import { Composition, CalculateMetadataFunction } from "remotion";
import { MyComposition } from "./Composition";
import { LogoSvg3D } from "./LogoSvg3D";
import { CampaignsDashboard } from "./CampaignsDashboard";

const calculateLogoMetadata: CalculateMetadataFunction<
  Record<string, unknown>
> = async () => {
  return {
    defaultCodec: "prores",
    defaultVideoImageFormat: "png",
    defaultPixelFormat: "yuva444p10le",
    defaultProResProfile: "4444",
  };
};

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="MyComp"
        component={MyComposition}
        durationInFrames={60}
        fps={30}
        width={1280}
        height={720}
      />
      <Composition
        id="CampaignsDashboard"
        component={CampaignsDashboard}
        durationInFrames={60}
        fps={30}
        width={1440}
        height={960}
      />
      <Composition
        id="LogoSvg3D"
        component={LogoSvg3D}
        durationInFrames={300}
        fps={30}
        width={1920}
        height={1080}
        calculateMetadata={calculateLogoMetadata}
      />
    </>
  );
};
