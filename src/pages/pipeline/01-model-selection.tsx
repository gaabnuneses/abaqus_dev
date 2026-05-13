import { useState } from "react";
import type { DragEvent } from "react";
import type { PipelinePageDefinition } from "../../types/pipeline";

function ModelJsonDropzone({
  file,
  onFileSelect
}: {
  file: { fileName: string; sizeLabel: string; lastModifiedLabel: string } | null;
  onFileSelect: (file: File | null) => void;
}) {
  const [isDragging, setIsDragging] = useState(false);

  function handleDragOver(event: DragEvent<HTMLLabelElement>) {
    event.preventDefault();
    setIsDragging(true);
  }

  function handleDragLeave(event: DragEvent<HTMLLabelElement>) {
    event.preventDefault();
    setIsDragging(false);
  }

  function handleDrop(event: DragEvent<HTMLLabelElement>) {
    event.preventDefault();
    setIsDragging(false);
    onFileSelect(event.dataTransfer.files?.[0] ?? null);
  }

  return (
    <label
      className={[
        "upload-card",
        "dropzone-card",
        file ? "filled" : "",
        isDragging ? "dragging" : ""
      ]
        .filter(Boolean)
        .join(" ")}
      onDragOver={handleDragOver}
      onDragEnter={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      <input
        type="file"
        accept=".json,application/json"
        onChange={(event) => onFileSelect(event.target.files?.[0] ?? null)}
      />

      <div className="dropzone-illustration">
        <span className="upload-icon">{file ? "OK" : "{}"}</span>
      </div>

      <div className="dropzone-copy">
        <strong>Arquivo do modelo</strong>
        <p>Arraste o arquivo `.json` para esta area ou clique para selecionar.</p>
        <small>Aceita arquivos .json</small>
      </div>

      <div className="file-meta">
        <span>{file?.fileName ?? "Nenhum arquivo selecionado"}</span>
        <span>
          {file ? `${file.sizeLabel} - ${file.lastModifiedLabel}` : "Obrigatorio para liberar a importacao da batimetria"}
        </span>
      </div>
    </label>
  );
}

const definition: PipelinePageDefinition = {
  id: "welcome-model-import",
  order: 1,
  title: "Importacao do arquivo de modelo",
  shortTitle: "Modelo JSON",
  description: "Envio do arquivo JSON que inicia o pipeline.",
  required: true,
  canEnter: () => true,
  isComplete: (state) => state.files.modelJson !== null,
  Component: ({ state, setFile }) => (
    <div className="page-shell">
      <section className="content-card">
        <div className="section-heading">
          <span className="eyebrow">Etapa 01</span>
          <h3>Importe o arquivo principal do modelo</h3>
        </div>

        <ModelJsonDropzone
          file={state.files.modelJson}
          onFileSelect={(file) => setFile("modelJson", file)}
        />

        <div className="info-panel">
          <div>
            <span className="eyebrow">Estado do bloco</span>
            <strong>
              {state.files.modelJson ? "Arquivo modelo carregado" : "Aguardando arquivo .json"}
            </strong>
          </div>
        </div>
      </section>
    </div>
  )
};

export default definition;
