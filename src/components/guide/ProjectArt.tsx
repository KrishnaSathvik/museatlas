import Image from "next/image";
import type { MuseProject } from "@/data/projects";
import { exampleMedia } from "@/data/example-media";
import { Illustration } from "./Illustration";

/** The editorial illustration, or the example's own screenshot until one exists. */
export function ProjectArt({ project, priority = false }: { project: MuseProject; priority?: boolean }) {
  const media = exampleMedia[project.slug];
  if (project.illustration === null && media) {
    return <div className="editorial-art screenshot-art">
      <Image src={media.src} alt={`${project.title}: screenshot from Meta’s example`} fill
        sizes="(max-width: 760px) 94vw, 48vw" preload={priority} />
    </div>;
  }
  return <Illustration id={project.slug} alt="" priority={priority} />;
}
