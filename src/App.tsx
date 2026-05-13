import { useMemo, useState } from "react";
import { PipelineSidebar } from "./components/PipelineSidebar";
import { formatBytes, formatDate } from "./lib/fileFormat";
import { pipelinePages } from "./lib/pipelineRegistry";
import type { PipelineState } from "./types/pipeline";

const initialState: PipelineState = {
  files: {
    modelJson: null,
    bathymetryInp: null
  }
};

export function App() {
  const [state, setState] = useState<PipelineState>(initialState);
  const [currentPageId, setCurrentPageId] = useState<string>(pipelinePages[0]?.id ?? "");

  const currentPage = useMemo(
    () => pipelinePages.find((page) => page.id === currentPageId) ?? pipelinePages[0],
    [currentPageId]
  );

  function setFile(field: "modelJson" | "bathymetryInp", file: File | null) {
    setState((current) => ({
      ...current,
      files: {
        ...current.files,
        [field]: file
          ? {
              fileName: file.name,
              sizeLabel: formatBytes(file.size),
              lastModifiedLabel: formatDate(file.lastModified)
            }
          : null
      }
    }));

    if (field === "modelJson" && file) {
      const nextPage = pipelinePages.find((page) => page.order > 1);
      if (nextPage) {
        setCurrentPageId(nextPage.id);
      }
    }
  }

  if (!currentPage) {
    return null;
  }

  return (
    <div className="app-shell">
      <PipelineSidebar
        pages={pipelinePages}
        state={state}
        currentPageId={currentPage.id}
        onSelectPage={setCurrentPageId}
      />

      <main className="app-content">
        <header className="topbar">
          <div>
            <span className="eyebrow">Workspace atual</span>
            <strong>Pipeline de simulacao modular</strong>
          </div>
          <div className="topbar-pill">
            <span>Arquivo modelo</span>
            <strong>{state.files.modelJson?.fileName ?? "Nao enviado"}</strong>
          </div>
        </header>

        {currentPage.Component({
          state,
          setFile
        })}
      </main>
    </div>
  );
}
