import type { ReactNode } from "react";

export type UploadedFileState = {
  fileName: string;
  sizeLabel: string;
  lastModifiedLabel: string;
} | null;

export type PipelineState = {
  files: {
    modelJson: UploadedFileState;
    bathymetryInp: UploadedFileState;
  };
};

export type PipelinePageContext = {
  state: PipelineState;
  setFile: (field: "modelJson" | "bathymetryInp", file: File | null) => void;
};

export type PipelinePageDefinition = {
  id: string;
  order: number;
  title: string;
  shortTitle: string;
  description: string;
  required: boolean;
  canEnter: (state: PipelineState) => boolean;
  isComplete: (state: PipelineState) => boolean;
  Component: (context: PipelinePageContext) => ReactNode;
};
