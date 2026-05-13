from pydantic import BaseModel, Field


class PipelineStatus(BaseModel):
    service: str = "abaqus-automatizator-api"
    status: str = "ok"
    message: str = "Backend Python pronto para integrar algoritmos cientificos."


class SimulationDraftRequest(BaseModel):
    model_kind: str = Field(..., examples=["2D+1/2", "3D"])
    model_file_name: str
    bathymetry_file_name: str


class SimulationDraftResponse(BaseModel):
    summary: str
    next_required_block: str
