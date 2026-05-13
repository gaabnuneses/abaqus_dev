# Backend Python

Este backend usa FastAPI para deixar a interface pronta para acoplar rotinas cientificas em Python.

## Rodar localmente

```powershell
cd backend
python -m venv .venv
.venv\Scripts\Activate.ps1
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

## Proximos usos

- Ler e validar os arquivos `.json` e `.inp`
- Encadear algoritmos numericos e bibliotecas cientificas
- Gerar o arquivo final de simulacao
