import type { PipelinePageDefinition, PipelineState } from "../types/pipeline";

type PipelineSidebarProps = {
  pages: PipelinePageDefinition[];
  state: PipelineState;
  currentPageId: string;
  onSelectPage: (pageId: string) => void;
};

export function PipelineSidebar({
  pages,
  state,
  currentPageId,
  onSelectPage
}: PipelineSidebarProps) {
  return (
    <aside className="pipeline-sidebar">
      <div className="sidebar-header">
        <span className="eyebrow">Pipeline</span>
        <h1>Abaqus Automatizator</h1>
        <p>Fluxo modular para montar arquivos de simulacao com etapas independentes e expansiveis.</p>
      </div>

      <ol className="pipeline-list">
        {pages.map((page, index) => {
          const canEnter = page.canEnter(state);
          const isComplete = page.isComplete(state);
          const isActive = currentPageId === page.id;

          return (
            <li key={page.id}>
              <button
                type="button"
                className={[
                  "pipeline-item",
                  isActive ? "active" : "",
                  isComplete ? "complete" : "",
                  !canEnter ? "locked" : ""
                ]
                  .filter(Boolean)
                  .join(" ")}
                onClick={() => canEnter && onSelectPage(page.id)}
                disabled={!canEnter}
              >
                <span className="step-index">{String(index + 1).padStart(2, "0")}</span>
                <span className="step-copy">
                  <strong>{page.shortTitle}</strong>
                  <span>{page.description}</span>
                </span>
                <span className="step-meta">
                  {page.required ? <em>Obrigatorio</em> : <em>Opcional</em>}
                  <i>{isComplete ? "Pronto" : canEnter ? "Pendente" : "Aguardando"}</i>
                </span>
              </button>
            </li>
          );
        })}
      </ol>
    </aside>
  );
}
