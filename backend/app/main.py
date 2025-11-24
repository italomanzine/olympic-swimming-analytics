import pandas as pd
from fastapi import FastAPI, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware
from typing import List, Dict, Optional
import os

app = FastAPI(title="Olympic Swimming Analytics API")

# Configurar CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], 
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Caminho do arquivo
CSV_PATH = os.path.join(os.path.dirname(__file__), "..", "data", "Olympic_Swimming_Results_1912to2020.csv")
DATA_FRAME = None

def parse_time(time_str):
    """Converte string de tempo para segundos (float). Trata mm:ss.cc, mm'ss"cc, hh:mm:ss."""
    try:
        time_str = str(time_str).strip()
        if not time_str or time_str in ["None", "DNS", "DSQ", "DQ", "nan"]:
            return None

        # Normalização de separadores para garantir formato padrão mm:ss.cc
        # Substitui aspas simples (') por dois pontos (:) -> separa minutos
        time_str = time_str.replace("'", ":")
        # Substitui aspas duplas (") por ponto (.) -> separa segundos de centésimos
        time_str = time_str.replace('"', '.')

        parts = time_str.split(":")
        
        if len(parts) == 3:
            # Formato hh:mm:ss.ms
            hours = float(parts[0])
            minutes = float(parts[1])
            seconds = float(parts[2])
            return hours * 3600 + minutes * 60 + seconds
        elif len(parts) == 2:
            # Formato mm:ss.ms
            minutes = float(parts[0])
            seconds = float(parts[1])
            return minutes * 60 + seconds
        else:
            # Formato ss.ms
            return float(time_str)
    except Exception:
        return None

@app.on_event("startup")
def load_data():
    """Carrega e processa o CSV na inicialização."""
    global DATA_FRAME
    try:
        df = pd.read_csv(CSV_PATH)
        
        # Normalização de colunas
        df.columns = [c.strip() for c in df.columns]
        
        # Criar colunas auxiliares
        df['DistanceStroke'] = df['Distance (in meters)'] + " " + df['Stroke']
        
        # Converter tempo
        df['TimeSeconds'] = df['Results'].apply(parse_time)
        
        # Normalizar Rank para string para facilitar filtro
        # Removemos .0 se existir (ex: 1.0 -> "1")
        df['Rank'] = df['Rank'].astype(str).str.replace(r'\.0$', '', regex=True)
        
        # Remover entradas sem tempo válido
        df = df.dropna(subset=['TimeSeconds'])
        
        # Ordenar por ano
        df = df.sort_values(by='Year')
        
        DATA_FRAME = df
        print("Dados carregados com sucesso!")
    except Exception as e:
        print(f"Erro ao carregar dados: {e}")

@app.get("/options")
def get_options():
    """Retorna as opções de filtros disponíveis."""
    if DATA_FRAME is None:
        raise HTTPException(status_code=503, detail="Dados não carregados")
    
    events = sorted(DATA_FRAME['DistanceStroke'].unique().tolist())
    genders = sorted(DATA_FRAME['Gender'].unique().tolist())
    
    countries = sorted([c for c in DATA_FRAME['Team'].dropna().unique().tolist() if isinstance(c, str)])
    
    priority = ['BRA', 'USA', 'AUS', 'CHN', 'GBR', 'FRA', 'GER']
    for p in reversed(priority):
        if p in countries:
            countries.remove(p)
            countries.insert(0, p)

    return {
        "events": events,
        "genders": genders,
        "countries": countries
    }

@app.get("/analytics")
def get_analytics(
    event: str = Query(..., description="Ex: 100m Freestyle"), 
    gender: str = Query(..., description="Ex: Men"), 
    country: str = Query(..., description="Ex: BRA")
):
    """
    Retorna dados para o gráfico comparando Ouro Mundial vs País Selecionado.
    """
    if DATA_FRAME is None:
        raise HTTPException(status_code=503, detail="Dados não carregados")
    
    # 1. Filtrar por Evento e Gênero
    df_filtered = DATA_FRAME[
        (DATA_FRAME['DistanceStroke'] == event) & 
        (DATA_FRAME['Gender'] == gender)
    ].copy()
    
    if df_filtered.empty:
        return {"gold": [], "country": [], "message": "No data for this combination"}

    # --- Série 1: Medalhistas de Ouro ---
    # Filtrar por Rank '1'. Como normalizamos para string, deve funcionar.
    # Alternativamente, pegamos Rank <= 3 e ordenamos pelo tempo mínimo para garantir o melhor tempo global do ano.
    # Mas Rank '1' é o correto para Ouro.
    df_gold = df_filtered[df_filtered['Rank'] == '1']
    
    # Se não achar Rank '1' (dados antigos podem faltar), pegamos o tempo mínimo absoluto daquele ano
    gold_series = df_gold.groupby('Year')['TimeSeconds'].min().reset_index()
    
    # Fallback: Se gold_series estiver muito vazio em comparação ao total,
    # podemos preencher com o min() global do ano, assumindo que o vencedor teve o menor tempo.
    if gold_series.empty or len(gold_series) < len(df_filtered['Year'].unique()) * 0.5:
         gold_series = df_filtered.groupby('Year')['TimeSeconds'].min().reset_index()

    # --- Série 2: País Selecionado ---
    df_country = df_filtered[df_filtered['Team'] == country]
    country_series = df_country.groupby('Year')['TimeSeconds'].min().reset_index()
    
    # --- Novos Insights ---
    # Determinar quem foram os vencedores reais para contar medalhas
    if df_gold.empty:
         # Fallback: agrupar por ano, pegar índice do menor tempo
         idx_min = df_filtered.groupby('Year')['TimeSeconds'].idxmin()
         df_winners = df_filtered.loc[idx_min]
    else:
         df_winners = df_gold

    # 1. Top Países (Dominância)
    top_countries = df_winners['Team'].value_counts().head(5).reset_index()
    top_countries.columns = ['Team', 'Count']
    
    # 2. Top Atletas (Hall da Fama)
    top_athletes = df_winners['Athlete'].value_counts().head(5).reset_index()
    top_athletes.columns = ['Athlete', 'Count']

    return {
        "gold": gold_series.to_dict(orient="records"),
        "country": country_series.to_dict(orient="records"),
        "top_countries": top_countries.to_dict(orient="records"),
        "top_athletes": top_athletes.to_dict(orient="records"),
        "country_code": country,
        "unit": "s"
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
