import React from "react";
import { Composition } from "remotion";
import { ReelFarmaciaPopular } from "./reels/ReelFarmaciaPopular";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="ReelFarmaciaPopular"
        component={ReelFarmaciaPopular}
        durationInFrames={600}
        fps={30}
        width={1080}
        height={1920}
      />
    </>
  );
};
