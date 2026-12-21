# Simulado Interativo — UFRN / IMD (Edital nº 109/2026-PROGESP)

Plataforma estática para GitHub Pages voltada ao treino de alta acurácia para o concurso **Magistério EBTT — Área: Inovação Tecnológica em Inteligência Artificial** (Instituto Metrópole Digital / UFRN).

## Recursos da Plataforma
- **Calibração pelo Edital e IPP:** cada questão é classificada por Ponto do Edital (1–10), Subassuntos (1.1–10.9), Tema Transversal (T1–T8), Nível de Prioridade e Índice de Prioridade/Probabilidade (IPP).
- **Raio-X de Banca Comentado:** explica detalhadamente por que a alternativa correta é verdadeira **e** diagnostica o erro exato de cada uma das 4 alternativas incorretas (com tipo de erro, fonte oficial verificada e Fato-Âncora de revisão).
- **Dois Modos de Estudo:**
  - *Modo Estudo (Feedback Imediato):* resposta comentada na hora.
  - *Modo Simulado (Cronometrado):* responda o bloco completo e confira o gabarito comentado ao final.
- **Ferramentas de Prova:** riscar alternativas (eliminação visual), favoritar questões difíceis, filtrar por Ponto/Prioridade/Status (erradas, não respondidas, favoritas), atalhos de teclado (`A–E`, `Enter`, `←/→`) e Caderno de Fatos-Âncora.
- **Carregamento Dinâmico (JSON) + Expansão via Agente:** importe lotes `.json` diretamente pelo navegador ou peça ao agente aqui no chat para gerar, auditar e publicar novas questões diretamente neste repositório.

## Como Adicionar Novas Questões (Fluxo Recomendado com o Agente)

Consulte [COMO_ADICIONAR_QUESTOES.md](COMO_ADICIONAR_QUESTOES.md) para o passo a passo completo. Em resumo, basta pedir ao agente no chat:

> *"Adicione 10 novas questões ao meu simulado sobre o Ponto 4 (MLOps e RAG) e Ponto 9 (EaD no IMD), audite com o Prompt 3, valide o JSON e publique no GitHub Pages."*
