import { Composition } from "remotion";
import { calculateTypeList, TypeList } from "./formats/TypeList";
import { TYPE_LISTS } from "./content";

export const RemotionRoot: React.FC = () => (
  <>
    {Object.entries(TYPE_LISTS).map(([id, props]) => (
      <Composition key={id} id={id} component={TypeList} width={1080} height={1920} fps={30} durationInFrames={300} defaultProps={props} calculateMetadata={calculateTypeList} />
    ))}
  </>
);
