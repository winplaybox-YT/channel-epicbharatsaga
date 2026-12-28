import React from "react";
import { Composition, registerRoot } from "remotion";
import { MASTER_VIDEO } from "@winplaybox-yt/video-core/core";
import {
  SAGA_H, SAGA_W, SagaLongComposition, SagaLongSchema, sagaLongDuration, type SagaLong,
  StoryDioramaComposition, StoryDioramaSchema, storyDioramaDuration, type StoryDiorama, withNarrationDurations,
} from "@winplaybox-yt/style-divine-painted";
import { CHANNELS } from "./channel";

const short = CHANNELS["epicbharatsaga"].resolve(1);
const long = CHANNELS["ebs-season-long"].resolve(1);
const Root: React.FC = () => (
  <>
    <Composition id="EpicBharatSaga" component={StoryDioramaComposition} schema={StoryDioramaSchema}
      width={MASTER_VIDEO.width} height={MASTER_VIDEO.height} fps={MASTER_VIDEO.fps}
      durationInFrames={storyDioramaDuration(short)} defaultProps={short}
      calculateMetadata={async ({ props }: { props: StoryDiorama }) => {
        const timed = await withNarrationDurations(props);
        return { durationInFrames: storyDioramaDuration(timed), props: timed };
      }} />
    <Composition id="EpicBharatSagaLong" component={SagaLongComposition} schema={SagaLongSchema}
      width={SAGA_W} height={SAGA_H} fps={MASTER_VIDEO.fps}
      durationInFrames={sagaLongDuration(long)} defaultProps={long}
      calculateMetadata={async ({ props }: { props: SagaLong }) => {
        const timed = { ...props, scenes: (await withNarrationDurations(props)).scenes };
        return { durationInFrames: sagaLongDuration(timed), props: timed };
      }} />
  </>
);
registerRoot(Root);
