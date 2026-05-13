# Abaqus Automatizator

Base inicial de um utilitario de engenharia com interface web modular e backend Python preparado para processamento cientifico.

## Stack escolhida

- Frontend: React + TypeScript + Vite
- Backend: FastAPI
- Tema: Nord
- Estrategia de modularidade: cada pagina do pipeline vive em um arquivo dentro de `src/pages/pipeline`

Essa combinacao e usual no mercado, fica profissional, roda no navegador, e deixa a parte cientifica livre para evoluir em Python sem acoplar a interface ao processamento.

O fluxo inicial foi simplificado para:

- Boas-vindas e upload do arquivo `.json`
- Importacao da batimetria `.inp`

## Como rodar a interface

```powershell
npm install
npm run dev
```

Abra o endereco mostrado no terminal, normalmente `http://localhost:5173`.

## Como rodar o backend Python

```powershell
cd backend
python -m venv .venv
.venv\Scripts\Activate.ps1
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

## Como o pipeline funciona

O app carrega automaticamente todos os arquivos em `src/pages/pipeline`.

- A ordem visual e logica vem do `order` exportado em cada arquivo
- Em empate, o nome do arquivo ajuda a manter previsibilidade
- Cada bloco define:
  - `canEnter`: quando a pagina pode ser acessada
  - `isComplete`: quando a etapa aparece como concluida
  - `required`: se o bloco e obrigatorio
  - `Component`: a interface da etapa

## Como adicionar uma nova etapa

Crie um novo arquivo em `src/pages/pipeline`, por exemplo:

`src/pages/pipeline/03-boundary-conditions.tsx`

Use a mesma estrutura das paginas existentes:

```tsx
import type { PipelinePageDefinition } from "../../types/pipeline";

const definition: PipelinePageDefinition = {
  id: "boundary-conditions",
  order: 3,
  title: "Condicoes de contorno",
  shortTitle: "Contornos",
  description: "Configure as condicoes fisicas do problema.",
  required: true,
  canEnter: (state) => Boolean(state.files.modelJson && state.files.bathymetryInp),
  isComplete: (state) => false,
  Component: () => {
    return <div>Nova etapa aqui para o pipeline.</div>;
  }
};

export default definition;
```

Sem alterar o `main`, a nova pagina entra na navegacao.

## Estrutura inicial

```text
src/
  components/
  lib/
  pages/
    pipeline/
      01-model-selection.tsx
      02-file-import.tsx
  styles/
  types/
backend/
  app/
```

## Observacoes de produto

- Para rodar em qualquer maquina com menos atrito, essa base pode evoluir depois para empacotamento desktop com Tauri.
- Isso permite usar o mesmo frontend web e o mesmo backend Python, mas distribuir como aplicativo instalavel.
- Para agora, a versao web local e a forma mais rapida de validar a experiencia e crescer o pipeline.
