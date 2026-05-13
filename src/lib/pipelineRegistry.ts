import type { PipelinePageDefinition } from "../types/pipeline";

type ModuleShape = {
  default: PipelinePageDefinition;
};

const pageModules = import.meta.glob("../pages/pipeline/*.tsx", {
  eager: true
}) as Record<string, ModuleShape>;

export const pipelinePages = Object.entries(pageModules)
  .map(([path, module]) => {
    const fileName = path.split("/").pop() ?? path;
    return {
      fileName,
      definition: module.default
    };
  })
  .sort((left, right) => {
    const orderDiff = left.definition.order - right.definition.order;
    if (orderDiff !== 0) {
      return orderDiff;
    }

    return left.fileName.localeCompare(right.fileName);
  })
  .map(({ definition }) => definition);
