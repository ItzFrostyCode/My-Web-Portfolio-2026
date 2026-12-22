import type { Scene } from "../ProjectMotion";
import { AdvisorScene, SscScene, SuturaScene, VcccScene } from "./web";
import { BasicLibraTrackScene, GymScene, LibraTrackScene, SchoolLibraryScene, SecureLendScene } from "./desktop";

/** Project id → its 10-second scene. Projects missing here show their screenshot. */
export const scenes: Record<string, Scene> = {
  sutura: SuturaScene,
  "ssc-sti-college-davao": SscScene,
  "tobbie-llenado-financial-advisor": AdvisorScene,
  "gym-subscription-membership-system": GymScene,
  libratrack: LibraTrackScene,
  "vccc-management-system": VcccScene,
  "school-library-management-system": SchoolLibraryScene,
  securelend: SecureLendScene,
  "basic-libratrack": BasicLibraTrackScene,
};
