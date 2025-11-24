import pandas as pd
import os

# Caminho relativo considerando que estou rodando da raiz ou frontend
CSV_PATH = "../backend/data/Olympic_Swimming_Results_1912to2020.csv"

try:
    df = pd.read_csv(CSV_PATH)
    print("Colunas:", df.columns.tolist())
    
    # Normalizar colunas
    df.columns = [c.strip() for c in df.columns]
    
    # Verificar Rank
    print("\nTipos de Rank únicos:", df['Rank'].unique())
    
    # Verificar Resultados estranhos para USA 2008 100m Breaststroke
    filtro = (df['Distance (in meters)'] == '100m') & \
             (df['Stroke'] == 'Breaststroke') & \
             (df['Gender'] == 'Men') & \
             (df['Year'] == 2008) & \
             (df['Team'] == 'USA')
             
    print("\nDados USA 2008 100m Breaststroke:")
    print(df[filtro][['Athlete', 'Results', 'Rank']])

except Exception as e:
    print(e)

