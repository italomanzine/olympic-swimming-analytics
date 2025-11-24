# Olympic Swimming Analytics 🏊‍♂️🥇

> Um dashboard fullstack interativo para visualizar a evolução histórica da natação olímpica (1912-2020), comparando a performance de nações contra os campeões mundiais.

## 🌟 Funcionalidades

O sistema oferece uma análise profunda com as seguintes ferramentas:

### 📊 Visualizações de Dados

1. **Evolução de Performance (Line Chart)**:
   * Compara a curva de tempo do Campeão Olímpico (Ouro) com o melhor tempo do país selecionado.
   * Eixo X com anos olímpicos (intervalos de 4 anos).
   * Tooltips interativos com tempos precisos (`MM'SS"CC`).
2. **Dominância por País (Bar Chart)**:
   * Ranking das nações que mais conquistaram medalhas de ouro na prova selecionada.
3. **Hall da Fama (Lista)**:
   * Top atletas com mais vitórias na história da prova.

### 🧠 Indicadores Chave (KPIs)

* **Recorde Mundial da Prova**: O tempo mais rápido já registrado em Olimpíadas para aquela categoria.
* **Recorde Nacional**: O melhor tempo histórico do país selecionado.
* **Gap (Diferença)**: A diferença de tempo entre o país e o ouro na última edição disputada.

### 🌍 Internacionalização (i18n)

Sistema traduzido integralmente para 5 idiomas:

* 🇧🇷 Português (Brasil)
* 🇺🇸 Inglês
* 🇪🇸 Espanhol
* 🇫🇷 Francês
* 🇨🇳 Mandarim

---

## 🏗 Arquitetura do Sistema

O projeto segue uma arquitetura de **Monorepo** com separação clara de responsabilidades.

### Big Picture

```mermaid
graph TD
    User((Usuário))
    Frontend[Frontend Next.js]
    Backend[Backend FastAPI]
    Data[(CSV Dataset)]

    User -->|Interage| Frontend
    Frontend -->|Requisições HTTP| Backend
    Backend -->|Lê/Processa| Data
    Backend -->|JSON| Frontend
```

### Fluxo de Dados (ETL)

Todo o processamento pesado acontece no backend Python para garantir performance no frontend.

```mermaid
sequenceDiagram
    participant F as Frontend (React)
    participant B as Backend (FastAPI)
    participant P as Pandas (ETL)

    Note over B: Startup
    B->>P: Carregar CSV na Memória
    P->>P: Limpar Dados (Remover DNS/DSQ)
    P->>P: Converter Tempos (1:04.50 -> 64.5s)
  
    Note over F: Usuário Seleciona Prova
    F->>B: GET /analytics?event=100m Freestyle&country=BRA
    B->>P: Filtrar DataFrame
    P->>P: Calcular Séries Temporais (Gold vs BRA)
    P->>P: Calcular Top Países e Atletas
    B-->>F: Retorna JSON Estruturado
    F->>F: Formata Tempo (64.5s -> 01'04"50)
    F->>F: Renderiza Gráficos
```

---

## 🚀 Como Rodar o Projeto

### Pré-requisitos

* **Python 3.10+**
* **Node.js 18+**

### 🐧 Linux / 🍏 macOS

1. **Backend (Terminal 1)**

   ```bash
   cd backend
   # Criar ambiente virtual
   python3 -m venv venv
   source venv/bin/activate

   # Instalar dependências
   pip install -r requirements.txt

   # Rodar servidor
   python app/main.py
   ```
2. **Frontend (Terminal 2)**

   ```bash
   cd frontend
   # Instalar dependências
   npm install

   # Rodar aplicação
   npm run dev
   ```

### 🪟 Windows

1. **Backend (PowerShell/CMD - Terminal 1)**

   ```powershell
   cd backend
   # Criar ambiente virtual
   python -m venv venv
   .\venv\Scripts\activate

   # Instalar dependências
   pip install -r requirements.txt

   # Rodar servidor
   python app/main.py
   ```
2. **Frontend (Terminal 2)**

   ```powershell
   cd frontend
   npm install
   npm run dev
   ```

Acesse: `http://localhost:3000`

---

## 📂 Estrutura de Pastas

```
/
├── backend/
│   ├── app/
│   │   └── main.py       # API e Lógica de ETL
│   ├── data/
│   │   └── *.csv         # Dataset Olímpico
│   ├── venv/             # Ambiente Virtual Python
│   └── requirements.txt
│
├── frontend/
│   ├── app/
│   │   ├── page.tsx      # Dashboard Principal
│   │   └── globals.css   # Estilos Globais
│   ├── components/
│   │   └── SwimmingChart.tsx # Gráfico Recharts
│   ├── utils/
│   │   └── translations.ts   # Dicionários i18n
│   └── package.json
│
└── README.md             # Documentação
```
