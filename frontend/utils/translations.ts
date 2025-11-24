export type Language = 'pt' | 'en' | 'es' | 'fr' | 'zh';

export const translations = {
  pt: {
    title: "Análise de Natação Olímpica",
    subtitle: "Compare recordes nacionais com campeões olímpicos ao longo da história.",
    loading: "Processando 100 anos de dados...",
    select_event: "Evento",
    select_gender: "Gênero",
    select_country: "País para Comparar",
    world_record: "Recorde Mundial (Ouro)",
    country_best: "Melhor do País",
    gap: "Diferença (Atual)",
    dominance: "Dominância (Mais Ouros)",
    hall_of_fame: "Hall da Fama (Top Atletas)",
    gold_medals: "Medalhas de Ouro",
    no_data: "Sem dados disponíveis",
    select_prompt: "Selecione os parâmetros para visualizar",
    chart_title: "Evolução de Performance",
    chart_legend_gold: "Campeão Olímpico (Ouro)",
    chart_legend_country: "Melhor", // Será sufixado com o código do país
    time_axis: "Tempo (segundos)",
    genders: {
      Men: "Masculino",
      Women: "Feminino"
    },
    strokes: {
      Freestyle: "Livre",
      Backstroke: "Costas",
      Breaststroke: "Peito",
      Butterfly: "Borboleta",
      Medley: "Medley",
      Relay: "Revezamento"
    }
  },
  en: {
    title: "Olympic Swimming Analytics",
    subtitle: "Compare national best performances against olympic champions across history.",
    loading: "Crunching 100 years of data...",
    select_event: "Event",
    select_gender: "Gender",
    select_country: "Comparison Country",
    world_record: "World Record (Gold)",
    country_best: "Country Best",
    gap: "Gap (Latest)",
    dominance: "Dominance (Most Gold Medals)",
    hall_of_fame: "Hall of Fame (Top Athletes)",
    gold_medals: "Gold Medals",
    no_data: "No data available",
    select_prompt: "Select parameters to view visualization",
    chart_title: "Performance Evolution",
    chart_legend_gold: "Olympic Champion (Gold)",
    chart_legend_country: "Best",
    time_axis: "Time (seconds)",
    genders: {
      Men: "Men",
      Women: "Women"
    },
    strokes: {
      Freestyle: "Freestyle",
      Backstroke: "Backstroke",
      Breaststroke: "Breaststroke",
      Butterfly: "Butterfly",
      Medley: "Medley",
      Relay: "Relay"
    }
  },
  es: {
    title: "Análisis de Natación Olímpica",
    subtitle: "Compare los récords nacionales con los campeones olímpicos a lo largo de la historia.",
    loading: "Procesando 100 años de datos...",
    select_event: "Evento",
    select_gender: "Género",
    select_country: "País a Comparar",
    world_record: "Récord Mundial (Oro)",
    country_best: "Mejor del País",
    gap: "Diferencia (Actual)",
    dominance: "Dominio (Más Oros)",
    hall_of_fame: "Salón de la Fama (Top Atletas)",
    gold_medals: "Medallas de Oro",
    no_data: "No hay datos disponibles",
    select_prompt: "Seleccione parámetros para ver",
    chart_title: "Evolución del Rendimiento",
    chart_legend_gold: "Campeón Olímpico (Oro)",
    chart_legend_country: "Mejor",
    time_axis: "Tiempo (segundos)",
    genders: {
      Men: "Masculino",
      Women: "Femenino"
    },
    strokes: {
      Freestyle: "Libre",
      Backstroke: "Espalda",
      Breaststroke: "Pecho",
      Butterfly: "Mariposa",
      Medley: "Estilos",
      Relay: "Relevos"
    }
  },
  fr: {
    title: "Analyse de la Natation Olympique",
    subtitle: "Comparez les records nationaux aux champions olympiques à travers l'histoire.",
    loading: "Traitement de 100 ans de données...",
    select_event: "Épreuve",
    select_gender: "Genre",
    select_country: "Pays à Comparer",
    world_record: "Record du Monde (Or)",
    country_best: "Meilleur du Pays",
    gap: "Écart (Actuel)",
    dominance: "Dominance (Plus de Médailles d'Or)",
    hall_of_fame: "Hall of Fame (Meilleurs Athlètes)",
    gold_medals: "Médailles d'Or",
    no_data: "Pas de données disponibles",
    select_prompt: "Sélectionnez les paramètres pour voir",
    chart_title: "Évolution de la Performance",
    chart_legend_gold: "Champion Olympique (Or)",
    chart_legend_country: "Meilleur",
    time_axis: "Temps (secondes)",
    genders: {
      Men: "Hommes",
      Women: "Femmes"
    },
    strokes: {
      Freestyle: "Nage Libre",
      Backstroke: "Dos",
      Breaststroke: "Brasse",
      Butterfly: "Papillon",
      Medley: "4 Nages",
      Relay: "Relais"
    }
  },
  zh: {
    title: "奥运游泳分析",
    subtitle: "比较历史上的国家记录与奥运冠军。",
    loading: "正在处理100年的数据...",
    select_event: "项目",
    select_gender: "性别",
    select_country: "比较国家",
    world_record: "世界纪录 (金牌)",
    country_best: "国家最佳",
    gap: "差距 (最新)",
    dominance: "统治力 (金牌最多)",
    hall_of_fame: "名人堂 (顶尖运动员)",
    gold_medals: "金牌数",
    no_data: "无可用数据",
    select_prompt: "选择参数以查看可视化",
    chart_title: "表现演变",
    chart_legend_gold: "奥运冠军 (金牌)",
    chart_legend_country: "最佳",
    time_axis: "时间 (秒)",
    genders: {
      Men: "男子",
      Women: "女子"
    },
    strokes: {
      Freestyle: "自由泳",
      Backstroke: "仰泳",
      Breaststroke: "蛙泳",
      Butterfly: "蝶泳",
      Medley: "混合泳",
      Relay: "接力"
    }
  }
};

// Helper para traduzir nomes de eventos compostos (ex: "100m Freestyle")
export function translateEvent(englishEvent: string, lang: Language): string {
  if (lang === 'en') return englishEvent;
  
  const t = translations[lang].strokes as Record<string, string>;
  let translated = englishEvent;
  
  Object.keys(t).forEach(englishKey => {
    if (translated.includes(englishKey)) {
      translated = translated.replace(englishKey, t[englishKey]);
    }
  });
  
  return translated;
}

// Helper para traduzir países comuns (Opcional, mas melhora a UX)
export function translateCountry(code: string, lang: Language): string {
  const countryMap: Record<string, Record<string, string>> = {
    'BRA': { pt: 'Brasil', es: 'Brasil', fr: 'Brésil', zh: '巴西' },
    'USA': { pt: 'EUA', es: 'EE.UU.', fr: 'États-Unis', zh: '美国' },
    'CHN': { pt: 'China', es: 'China', fr: 'Chine', zh: '中国' },
    'JPN': { pt: 'Japão', es: 'Japón', fr: 'Japon', zh: '日本' },
    'GER': { pt: 'Alemanha', es: 'Alemania', fr: 'Allemagne', zh: '德国' },
    'FRA': { pt: 'França', es: 'Francia', fr: 'France', zh: '法国' },
    'AUS': { pt: 'Austrália', es: 'Australia', fr: 'Australie', zh: '澳大利亚' },
    'GBR': { pt: 'Reino Unido', es: 'Reino Unido', fr: 'Royaume-Uni', zh: '英国' },
    'ITA': { pt: 'Itália', es: 'Italia', fr: 'Italie', zh: '意大利' },
    'RUS': { pt: 'Rússia', es: 'Rusia', fr: 'Russie', zh: '俄罗斯' },
    'URS': { pt: 'URSS', es: 'URSS', fr: 'URSS', zh: '苏联' }
  };

  if (lang === 'en' || !countryMap[code] || !countryMap[code][lang]) {
    return code;
  }
  return countryMap[code][lang];
}

