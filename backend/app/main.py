from fastapi import FastAPI

from .models import PipelineStatus, SimulationDraftRequest, SimulationDraftResponse

app = FastAPI(
    title="Abaqus Automatizator API",
    version="0.1.0",
    summary="Backend de apoio para processamento numerico e integracao com bibliotecas Python."
)


@app.get("/api/health", response_model=PipelineStatus)
def healthcheck() -> PipelineStatus:
    return PipelineStatus()


@app.post("/api/pipeline/draft", response_model=SimulationDraftResponse)
def create_simulation_draft(payload: SimulationDraftRequest) -> SimulationDraftResponse:
    return SimulationDraftResponse(
        summary=(
            f"Rascunho iniciado para o modelo {payload.model_kind} com "
            f"{payload.model_file_name} e {payload.bathymetry_file_name}."
        ),
        next_required_block="Adicionar novo arquivo em src/pages/pipeline para continuar o fluxo."
    )
