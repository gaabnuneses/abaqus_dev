import type { PipelinePageDefinition, UploadedFileState } from "../../types/pipeline";

function FileUploadCard({
  title,
  extension,
  description,
  file,
  onFileChange
}: {
  title: string;
  extension: string;
  description: string;
  file: UploadedFileState;
  onFileChange: (file: File | null) => void;
}) {
  return (
    <label className={`upload-card ${file ? "filled" : ""}`}>
      <input
        type="file"
        accept={extension}
        onChange={(event) => onFileChange(event.target.files?.[0] ?? null)}
      />
      <span className="upload-icon">{file ? "OK" : "+"}</span>
      <strong>{title}</strong>
      <p>{description}</p>
      <small>Aceita arquivos {extension}</small>

      <div className="file-meta">
        <span>{file?.fileName ?? "Nenhum arquivo selecionado"}</span>
        <span>{file ? `${file.sizeLabel} - ${file.lastModifiedLabel}` : "Obrigatorio para prosseguir"}</span>
      </div>
    </label>
  );
}

const definition: PipelinePageDefinition = {
  id: "file-import",
  order: 2,
  title: "Importacao da batimetria",
  shortTitle: "Batimetria",
  description: "Carregue o arquivo INP depois que o modelo JSON estiver presente.",
  required: true,
  canEnter: (state) => state.files.modelJson !== null,
  isComplete: (state) => Boolean(state.files.bathymetryInp),
  Component: ({ state, setFile }) => (
    <div className="page-shell">
      <section className="content-card">
        <div className="section-heading">
          <span className="eyebrow">Etapa 02</span>
          <h3>Importacao da batimetria</h3>
          <p>
            Com o arquivo de modelo carregado, agora voce pode anexar o `.inp` que representa a
            base geometrica ou malha de entrada da simulacao.
          </p>
        </div>

        <div className="upload-grid upload-grid-single">
          <FileUploadCard
            title="Batimetria"
            extension=".inp"
            description="Arquivo INP que representa a base geometrica ou malha de entrada."
            file={state.files.bathymetryInp}
            onFileChange={(file) => setFile("bathymetryInp", file)}
          />
        </div>

        <div className="info-panel">
          <div>
            <span className="eyebrow">Estado do bloco</span>
            <strong>
              {state.files.bathymetryInp ? "Batimetria carregada" : "Aguardando arquivo .inp"}
            </strong>
          </div>
          <p>
            Bloco obrigatorio: este passo completa os arquivos-base necessarios para futuras etapas
            de validacao, transformacao e exportacao.
          </p>
        </div>
      </section>
    </div>
  )
};

export default definition;
