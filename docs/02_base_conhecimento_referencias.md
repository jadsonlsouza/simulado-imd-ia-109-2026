# Base de Conhecimento Oficial, Referências Bibliográficas e Fontes Verificadas

**Concurso Público:** UFRN / Instituto Metrópole Digital (IMD) — Edital nº 109/2026-PROGESP  
**Carreira:** Magistério do Ensino Básico, Técnico e Tecnológico (EBTT)  
**Área de Conhecimento:** Inovação Tecnológica em Inteligência Artificial  
**Documento Base de Entrada:** [01_matriz_assuntos_probabilidade.md](file:///Users/jadsonsouza/.gemini/antigravity/scratch/concurso-imd-ia-109-2026/01_matriz_assuntos_probabilidade.md) (93 subassuntos, 8 temas transversais T1–T8, 5 lacunas bibliográficas mapeadas)  
**Finalidade:** Curadoria verificada de documentos oficiais, legislação atualizada, livros-texto canônicos, artigos científicos seminais/recentes, frameworks institucionais, fatos-âncora/pegadinhas de banca e bases oficiais de questões para sustentar a elaboração de simulados, questões comentadas e roteiros de estudo com acurácia máxima.

---

## 1. Guia de Uso desta Base para Geração de Questões de Alta Acurácia

### 1.1 Taxonomia de Confiabilidade das Fontes

Toda questão objetiva ou discursiva, bem como seu gabarito comentado e padrão de resposta, deve ancorar-se explicitamente em pelo menos uma fonte classificada nos três níveis abaixo:

| Nível | Categoria de Fonte | Exemplos no Escopo do Concurso | Uso Recomendado na Elaboração de Questões |
| :---: | :--- | :--- | :--- |
| **Nível 1 (Vinculante / Primário)** | **Normas, Legislação, Atos Regulatórios, PPCs e Documentos Institucionais Oficiais** | Edital nº 109/2026-PROGESP (Anexo II); PPC Técnico em IA (2026); PPC BIA (2024); Projeto Metrópole IA 360; Leis Federais (LDB, LGPD, LPI, Lei de Software, LDA, Marco Legal CT&I, Marco Legal das Startups, Governo Digital); Decretos (nº 9.283/2018, nº 12.456/2025); Resoluções CNE e UFRN (CONSEPE/CONSUNI); Regulamento EU AI Act (UE) 2024/1689. | **Fonte soberana** para afirmações sobre prazos, percentuais, competências legais, papéis institucionais do IMD/UFRN, regras de avaliação, titularidade de PI, bases legais de dados e classificação de riscos regulatórios. |
| **Nível 2 (Científico / Canônico)** | **Livros-Texto de Referência e Artigos Científicos Revisados por Pares** | Obras adotadas nos PPCs (marcadas como `[PPC Oficial]`, ex.: Faceli et al., Russell & Norvig, Huyen, Géron, Goodfellow et al., Foster, Tunstall et al., Barocas et al., Coeckelbergh, O'Neil, Rosa, Fava) + obras canônicas complementares (`[Complementar Verificado]`) + artigos seminais (NeurIPS, ICSE, ICLR, KDD, NAACL, ACM FAccT, CACM, *Research Policy*, *ACM Computing Surveys*). | **Base conceitual e técnica** para definições rigorosas, algoritmos, arquiteturas de ML/DL/IA Gen, MLOps, XAI, gestão da inovação, metodologias ágeis, modelagem de negócios, design instrucional e PBL. |
| **Nível 3 (Técnico / Operacional)** | **Guias Técnicos Oficiais, Frameworks Internacionais e Portais Institucionais** | NIST AI RMF 1.0 (AI 100-1) e AI 600-1; ISO/IEC 42001:2023; Manual de Oslo 4ª ed. (OCDE/Eurostat); Princípios de IA da OCDE (2024); Recomendação UNESCO sobre Ética da IA; CAST UDL Guidelines 3.0 (2024); Scrum Guide (2020); Microsoft TDSP; Portaria INPI/PR nº 411/2020; Manuais FORTEC/INPI; Portais AGIR/UFRN, SEDIS/UFRN, IMD, Metrópole Parque e NPAD. | **Base aplicada e de boas práticas** para estudos de caso, arquiteturas de referência, governança organizacional de IA, gestão de riscos, acessibilidade educacional e fluxos práticos de PI/EaD. |

### 1.2 Regras de Precedência e Atualizações Críticas Verificadas (2024–2026)

Em áreas dinâmicas como Inteligência Artificial e regulação educacional, **normas mais recentes de Nível 1 prevalecem sobre referências mais antigas citadas nos PPCs**, cabendo ao gerador de questões **explicitar a evolução normativa** no enunciado ou comentário:

1. **Marco Legal da IA no Brasil — PL nº 2.338/2023 (Status Verificado):**
   - O PPC do BIA (2024) cita o antigo PL 5051/2019; entretanto, o debate legislativo brasileiro consolidou-se no **PL nº 2.338/2023** (apresentado no Senado com base em comissão de juristas).
   - **Tramitação real verificada:** Aprovado por unanimidade no Plenário do Senado Federal em **10 de dezembro de 2024**; remetido à Câmara dos Deputados em **17 de março de 2025**; teve **regime de urgência aprovado em 16 de dezembro de 2026** (298 votos a 154), com votação final em Plenário **adiada para a primeira semana de fevereiro de 2027** (relatoria do Dep. Aguinaldo Ribeiro). **Atenção:** ainda é *Projeto de Lei em tramitação*, não lei sancionada — nunca tratá-lo como lei vigente em gabarito!
2. **Plano Brasileiro de Inteligência Artificial — PBIA 2024–2028 (MCTI/CGEE):**
   - Lançado pelo MCTI em parceria com o CGEE, prevê investimentos de cerca de **R$ 23 bilhões (2024–2028)** estruturados em infraestrutura de supercomputação com energia renovável, LLMs em português (soberania linguística e cultural), IA no setor público, capacitação em massa e inovação no setor produtivo — complementando e atualizando a **EBIA (2021)** citada no PPC do BIA.
3. **Regulamento Europeu de IA — EU AI Act — Regulamento (UE) 2024/1689:**
   - O PPC do BIA (2024) ainda menciona a proposta de 2021; o texto definitivo foi assinado em **13/06/2024**, publicado no Jornal Oficial da UE em **12/07/2024** e entrou em vigor em **01/08/2024**, com aplicação escalonada: proibições (risco inaceitável, Art. 5º) e literacia em IA (Art. 4º) a partir de **fevereiro de 2025**; obrigações de modelos de IA de propósito geral (GPAI) e governança a partir de **agosto de 2025**; regras de transparência (Art. 50) e fiscalização ampla em **agosto de 2026**; e obrigações plenas de sistemas de alto risco / sandboxes estendendo-se até **agosto/dezembro de 2027**.
4. **Novo Marco Regulatório da EaD no Ensino Superior — Decreto nº 12.456/2025:**
   - Publicado em **19 de maio de 2025**, **revogou o Decreto nº 9.057/2017** (e alterou o Decreto nº 9.235/2017), extinguindo cursos de graduação 100% remotos e instituindo três formatos com percentuais mínimos presenciais/síncronos mediados: **Presencial** (mín. 70% presencial), **Semipresencial** (mín. 30% presencial + 20% presenciais ou síncronas mediadas) e **A Distância** (mín. 10% presencial + 10% presenciais ou síncronas mediadas), além de vedar oferta EaD/semipresencial para cursos específicos (Medicina, Direito, Odontologia, Enfermagem e Psicologia). **Cuidado de banca:** diferenciar o regime da **Educação Superior** (Decreto nº 12.456/2025 e Res. 026/2024-CONSEPE) do regime da **Educação Profissional Técnica de Nível Médio — EPT** (Res. CNE/CP nº 1/2021, Lei nº 14.645/2023 e Res. 050/2020-CONSEPE, base do Técnico em IA do IMD).
5. **Diretrizes CAST UDL 3.0 (2024) e Atualização dos Princípios de IA da OCDE (Maio/2024):**
   - O *Universal Design for Learning (UDL/DUA)* recebeu em **julho de 2024** sua versão **3.0**, incorporando explicitamente identidade, pertencimento, reparação de barreiras sistêmicas e combate a vieses.
   - Os **Princípios de IA da OCDE** (2019) foram formalmente **atualizados em maio de 2024** para incorporar sistemas de IA generativa, segurança e transparência; em paralelo, o NIST lançou o **NIST AI 600-1** (*Generative AI Profile*, julho/2024) como perfil complementar ao **NIST AI RMF 1.0 (NIST AI 100-1, 2023)**, e a ISO publicou a norma certificável **ISO/IEC 42001:2023** (AIMS).

### 1.3 Mapa de Cobertura das 5 Lacunas Bibliográficas dos PPCs (Seção 5.6 da Matriz)

| Lacuna Mapeada pelo Agente 1 | Pontos Impactados | Obras, Normas e Guias Verificados que Fecham Integralmente a Lacuna |
| :--- | :---: | :--- |
| **Lacuna 1 — Transformação Digital e Estratégia de IA** | Ponto 3 | Rogers (2017); Westerman, Bonnet & McAfee (2014); Davenport (2018); Lei nº 14.129/2021 (Governo Digital); PBIA 2024–2028 (MCTI). |
| **Lacuna 2 — Gestão da Inovação e Ecossistemas** | Ponto 5 | Manual de Oslo 4ª ed. (OCDE/Eurostat, 2018); Chesbrough (2003); Tidd & Bessant (Bookman); Christensen (1997); Etzkowitz & Leydesdorff (2000); Carayannis & Campbell (2009); Política de Inovação da UFRN (Res. nº 005/2022-CONSEPE). |
| **Lacuna 3 — Metodologias Ágeis para Projetos de Inovação e IA** | Ponto 6 | Manifesto Ágil (Beck et al., 2001); Scrum Guide (Schwaber & Sutherland, 2020); Anderson (2010 — Kanban); Brown (2009 — Design Thinking); Caroli (Lean Inception); Ries (2011 — Lean Startup); Studer et al. (2021 — CRISP-ML(Q)); Microsoft TDSP; Saltz (Data-Driven Scrum). |
| **Lacuna 4 — Empreendedorismo Tecnológico, PI e Transferência de Tecnologia** | Ponto 7 | Osterwalder & Pigneur (Business Model Generation); Blank & Dorf (Startup: Manual do Empreendedor); Leis nº 9.279/1996 (LPI), nº 9.609/1998 (Software), nº 9.610/1998 (LDA), nº 10.973/2004 e nº 13.243/2016 + Decreto nº 9.283/2018 (Marco Legal CT&I), LC nº 182/2021 (Startups/CPSI); Portaria INPI/PR nº 411/2020 (IIC); Manuais FORTEC/INPI e Portal AGIR/UFRN. |
| **Lacuna 5 — EaD (Design Instrucional, Videoaulas, DUA) e PBL/Projetos Integradores** | Pontos 9 e 10 | Filatro et al. (Design Instrucional 4.0); Bacich & Moran (2018 — Metodologias Ativas); Bender (2014 — ABP/PBL); Moore & Kearsley (Educação a Distância); Referenciais de Qualidade EaD (MEC/SEED, 2007); Decreto nº 12.456/2025; Resolução CNE/CEB nº 1/2022 (BNCC Computação); CAST UDL Guidelines 3.0 (2024); Portal SEDIS/UFRN. |

---

## 2. Curadoria Completa por Ponto do Edital (Pontos 1 a 10)

> **Convenção de Etiquetas:** `[PPC Oficial]` indica obra ou documento expressamente citado nos PPCs oficiais do IMD/UFRN (Técnico em IA 2026 ou BIA 2024). `[Complementar Verificado]` indica obra, artigo, norma ou guia verificado via pesquisa oficial para aprofundamento ou fechamento das lacunas da Seção 5.6.

---

### Ponto 1: Inteligência Artificial aplicada à inovação tecnológica
**Prioridade Agente 1:** `Crítica` (**IPP: 93%** — 3º no Ranking) | **Prova Didática:** Direta — Tema 1 (*IA aplicada à inovação tecnológica*) | **Transversais:** T1, T3, T5 | **Subassuntos:** 1.1 a 1.9

#### a) Documentos Oficiais, Legislação e Normas Técnicas
- **Edital nº 109/2026-PROGESP/UFRN — Anexo II** `[PPC Oficial]`: define o título da área do concurso (*Inovação Tecnológica em Inteligência Artificial*), o Ponto 1 da Prova Escrita, o Tema 1 da Prova Didática e a expectativa de participação no Metrópole IA 360.
- **Projeto Metrópole IA 360 (IMD/UFRN)** `[PPC Oficial]`: programa estratégico que articula 7 trilhas formativas (TecnoIA, FIC IA, FocoIA, ConectIA, BIA, AvançaIA, NanoIA — meta de 37.240 capacitados em 5 anos) ao ecossistema de P&D&I (Metrópole Parque, nIACD, NPAD, Metrópole IA).
- **PPC dos Cursos Técnicos do IMD — Habilitação Técnico em IA (2026)** `[PPC Oficial]`: fichas de `IMD1096` (IA Aplicada, 40h — obrigatória nos 7 cursos técnicos), `IMD1098` (Introdução à IA) e `IMD1105` (IA Generativa, 60h).
- **PPC do Bacharelado em Inteligência Artificial — BIA (2024)** `[PPC Oficial]`: Seções 2.1, 2.4, 4.1, 5.5 (NPAD), `IMD3001`, `IMD3004` (IA Generativa), `IMD3006` (Pesquisa e Inovação), `IMD3011` (Datacentric AI) e `IMD1116` (HPC).
- **Plano Brasileiro de Inteligência Artificial — PBIA (2024–2028)** `[Complementar Verificado]` — MCTI/CGEE (R$ 23 bilhões; supercomputação renovável, LLMs em português, inovação produtiva e setor público). Portal oficial: https://www.gov.br/mcti
- **Estratégia Brasileira de Inteligência Artificial — EBIA (2021)** `[PPC Oficial]` — MCTI (eixos temáticos de pesquisa, desenvolvimento, inovação e empreendedorismo).

#### b) Livros-Texto de Referência
- `[PPC Oficial]` **FACELI, Katti; LORENA, Ana Carolina; GAMA, João; ALMEIDA, Tiago; CARVALHO, André C. P. L. F.** *Inteligência Artificial: Uma Abordagem de Aprendizado de Máquina*. Rio de Janeiro/São Paulo: LTC, 2020/2021. ISBN: 9788521637349. *(Obra mais citada no PPC Técnico: `IMD1096`, `IMD1098`, `IMD1100`, `IMD1102`, `IMD1104`).*
- `[PPC Oficial]` **RUSSELL, Stuart; NORVIG, Peter.** *Inteligência Artificial: Uma Abordagem Moderna*. Rio de Janeiro: LTC, 2022. *(Base canônica de taxonomia, agentes inteligentes, raciocínio simbólico vs. estatístico e limites da IA; citada em `IMD1098`, `IMD1100`, `IMD1104`).*
- `[PPC Oficial]` **CARVALHO, André C. P. L. F. et al.** *Ciência de Dados — Fundamentos e Aplicações*. Rio de Janeiro: LTC, 2024. ISBN: 9788521638766. *(Citada em `IMD1096`).*
- `[PPC Oficial]` **TAULLI, Tom.** *Introdução à Inteligência Artificial: uma abordagem não técnica*. São Paulo: Novatec, 2019. *(Citada em `IMD1098`).*
- `[PPC Oficial]` **FOSTER, David.** *Generative Deep Learning: Teaching Machines to Paint, Write, Compose, and Play*. O'Reilly Media, 2023. *(Citada em `IMD1105`).*
- `[Complementar Verificado]` **HUYEN, Chip.** *AI Engineering: Building Applications with Foundation Models*. O'Reilly Media, 2025. *(Referência atualíssima para engenharia de aplicações inovadoras com modelos fundacionais, agentes, RAG e avaliação).*

#### c) Artigos Científicos Seminais e Recentes
- **VASWANI, Ashish; SHAZEER, Noam; PARMAR, Niki; USZKOREIT, Jakob; JONES, Llion; GOMEZ, Aidan N.; KAISER, Łukasz; POLOSUKHIN, Illia.** *Attention Is All You Need*. Advances in Neural Information Processing Systems (**NeurIPS 2017**). *(Introduziu a arquitetura Transformer baseada puramente em autoatenção, viabilizando a revolução dos LLMs e da IA generativa).*
- **ZHA, Daochen; BHAT, Zaid Pervaiz; LAI, Kwei-Herng; YANG, Fan; JIANG, Zhimeng; ZHONG, Shaochen; HU, Xia.** *Data-centric Artificial Intelligence: A Survey*. **ACM Computing Surveys**, v. 57, n. 5, Artigo 11, janeiro de 2025 (preprint 2023). *(Taxonomia sistemática de Data-Centric AI cobrindo coleta, qualidade, curadoria e manutenção de dados ao longo do ciclo de ML — referência direta para o subassunto 1.7 e `IMD3011`).*
- **GOODFELLOW, Ian et al.** *Generative Adversarial Nets*. **NeurIPS 2014**. *(Marco seminal da modelagem generativa via competição entre gerador e discriminador).*
- **HO, Jonathan; JAIN, Ajay; ABBEEL, Pieter.** *Denoising Diffusion Probabilistic Models*. **NeurIPS 2020**. *(Base matemática e empírica dos modelos modernos de difusão para geração visual e multimodal).*
- **OUYANG, Long et al.** *Training language models to follow instructions with human feedback* (InstructGPT). **NeurIPS 2022**. *(Estabeleceu o pipeline SFT → Reward Model → PPO/RLHF que alinhou LLMs para uso prático inovador).*

#### d) Materiais Institucionais / Frameworks / Guias Oficiais
- **Portal do Instituto Metrópole Digital (IMD/UFRN):** https://www.imd.ufrn.br *(estrutura acadêmica, núcleos integradores nIACD, SETE, nPITI, BioME).*
- **Núcleo de Processamento de Alto Desempenho (NPAD/IMD/UFRN):** https://npad.imd.ufrn.br *(infraestrutura de supercomputação da UFRN para P&D em IA, simulações e treinamento em larga escala).*
- **Metrópole Parque / Inova Metrópole (IMD/UFRN):** ecossistema de 128 empresas (~2.800 empregos) e incubadora integrada ao IMD para transferência de pesquisa aplicada em IA.
- **OECD.AI Policy Observatory:** https://oecd.ai *(taxonomia internacional de sistemas de IA, indicadores de pesquisa e inovação em IA).*

#### e) Fatos-Âncora e Pegadinhas Clássicas de Banca
1. **Fato-Âncora — Taxonomia (ANI vs. AGI; Discriminativa vs. Generativa):** Sistemas em produção hoje (incluindo LLMs e sistemas multimodais) continuam classificados como **IA Estreita/Restrita (ANI)**, ainda que de propósito geral (*GPAI*); modelos **discriminativos** aprendem a fronteira de decisão $P(Y|X)$, enquanto modelos **generativos** modelam a distribuição conjunta $P(X,Y)$ ou $P(X)$ para sintetizar novos dados.
   - *Pegadinha típica:* Afirmar que LLMs atuais atingiram **IA Geral (AGI)** ou confundir *IA de Propósito Geral (GPAI)* com *AGI*.
2. **Fato-Âncora — *Data-Centric AI* vs. *Model-Centric AI*:** Na abordagem *model-centric*, mantêm-se os dados fixos e itera-se sobre arquiteturas/hiperparâmetros; na abordagem **Data-Centric AI** (`IMD3011` / Zha et al., 2025), mantém-se o modelo relativamente estável e melhora-se sistematicamente consistência de rótulos, representatividade, cobertura de casos de borda e curadoria de dados.
   - *Pegadinha típica:* Reduzir *Data-Centric AI* a "coletar Big Data em maior volume", ignorando que qualidade, consistência e redução de ruído em conjuntos menores frequentemente superam volume bruto ruidoso.
3. **Fato-Âncora — IA na Engenharia de Software (`IMD1096`):** Ferramentas generativas aumentam a produtividade em geração de código, testes e refatoração, mas introduzem riscos de **alucinação de APIs/bibliotecas, vulnerabilidades de segurança, violação de licenças e regressão semântica**, exigindo revisão humana e testes automatizados rigorosos.
   - *Pegadinha típica:* Tratar código gerado por LLM como dispensando revisão por pares ou testes unitários.
4. **Fato-Âncora — Papel do NPAD e HPC vs. Edge AI:** O **NPAD/IMD** provê supercomputação (clusters/GPUs) para treinamento intensivo e pesquisa científica; já **Edge AI / TinyML** executa inferência próxima ao sensor (IoT) para reduzir latência, tráfego de rede e exposição de dados sensíveis.
   - *Pegadinha típica:* Confundir requisitos de *treinamento* (tipicamente HPC/nuvem) com requisitos de *inferência em tempo real com conectividade restrita* (Edge AI).
5. **Fato-Âncora — Articulação do Metrópole IA 360:** O programa prevê **7 trilhas** (TecnoIA, FIC IA, FocoIA, ConectIA, BIA, AvançaIA, NanoIA) + capacitação de Staff UFRN e Sociedade, somando meta de **37.240 capacitados em 5 anos** e contratação de **20 docentes (10 MS + 10 EBTT)**.
   - *Pegadinha típica:* Restringir o papel do docente EBTT no IMD apenas a aulas expositivas do ensino técnico, ignorando a atuação transversal no IA 360, projetos integradores, P&D aplicado e extensão.

---

### Ponto 2: Desenvolvimento de produtos e serviços baseados em Inteligência Artificial
**Prioridade Agente 1:** `Crítica` (**IPP: 91%** — 4º no Ranking) | **Prova Didática:** Direta — Tema 2 (*Desenvolvimento de produtos e serviços baseados em IA*) | **Transversais:** T1, T2, T6, T8 | **Subassuntos:** 2.1 a 2.9

#### a) Documentos Oficiais, Legislação e Normas Técnicas
- **Edital nº 109/2026-PROGESP — Anexo II** `[PPC Oficial]`: Ponto 2 da Escrita e Tema 2 da Didática.
- **PPC do BIA (2024)** `[PPC Oficial]`: `IMD3005` (MLOps, 60h — obrigatória 7º período), `IMD3004` (IA Generativa), `IMD3008` (UI/UX), `IMD0510` (Acessibilidade Digital), `IMD1151` (Ciência de Dados), `IMD1152` (Coleta e Raspagem), `DIM0522` (Linhas de Produtos de Software), `IMD3009` (Economia Digital), `IMD0416` (Segurança da Informação) e Seção 7.2.1 (itens 9–13).
- **PPC Técnico em IA (2026)** `[PPC Oficial]`: `IMD1100` (Aprendizado de Máquina — adota Chip Huyen 2024), `IMD1103` (PLN — chatbots/sumarização) e `IMD1105` (IA Generativa — ferramentas práticas).
- **ISO/IEC 42001:2023** `[Complementar Verificado]`: sistema de gestão de IA (AIMS) aplicável ao ciclo de vida de produtos e serviços de IA (https://www.iso.org).
- **NIST AI 600-1 (Julho/2024)** `[Complementar Verificado]`: *Artificial Intelligence Risk Management Framework: Generative Artificial Intelligence Profile* — controles práticos para produtos com IA generativa (alucinações, *prompt injection*, procedência, segurança). Portal: https://www.nist.gov

#### b) Livros-Texto de Referência
- `[PPC Oficial]` **HUYEN, Chip.** *Projetando Sistemas de Machine Learning: Processo Interativo Para Aplicações Prontas Para Produção*. Alta Books, 2024. *(Obra-âncora oficial do PPC Técnico `IMD1100` para engenharia de produtos de ML, drift, métricas, feature stores e MLOps).*
- `[Complementar Verificado]` **HUYEN, Chip.** *AI Engineering: Building Applications with Foundation Models*. O'Reilly Media, 2025. *(Padrões de produto com LLMs: prompting, RAG, fine-tuning, agentes, guardrails, latência, custo e avaliação LLM-as-a-judge).*
- `[PPC Oficial]` **VAJJALA, Sowmya et al.** *Practical Natural Language Processing: A Comprehensive Guide to Building Real-World NLP Systems*. O'Reilly Media, 1ª ed., 2020. *(Citada em `IMD1103` — foco em produtos reais de PLN e chatbots).*
- `[PPC Oficial]` **TUNSTALL, Lewis; VON WERRA, Leandro; WOLF, Thomas.** *Natural Language Processing with Transformers*. O'Reilly Media, 1ª ed., 2022. *(Citada em `IMD1103` e `IMD1105`).*
- `[PPC Oficial]` **GÉRON, Aurélien.** *Mãos à Obra: Aprendizado de Máquina com Scikit-Learn, Keras & TensorFlow*. São Paulo: Novatec, 2021. *(Citada em `IMD1100` e `IMD1102` — pipeline ponta a ponta, métricas e implantação).*

#### c) Artigos Científicos Seminais e Recentes
- **SCULLEY, D.; HOLT, Gary; GOLOVIN, Daniel; DAVYDOV, Eugene; PHILLIPS, Todd; EBNER, Dietmar; CHAUDHARY, Vinay; YOUNG, Michael; CRESPO, Jean-François; DENNISON, Dan.** *Hidden Technical Debt in Machine Learning Systems*. **NeurIPS 2015**. *(Identificou antipadrões críticos em produtos de ML: princípio CACE — Change Anything Changes Everything, pipeline jungles, glue code, hidden feedback loops e undeclared consumers).*
- **AMERSHI, Saleema; BEGEL, Andrew; BIRD, Christian; DELINE, Robert; GALL, Harald; KAMAR, Ece; NAGAPPAN, Nachiappan; NUSHI, Besmira; ZIMMERMANN, Thomas.** *Software Engineering for Machine Learning: A Case Study*. **ICSE-SEIP 2019** (Microsoft). *(Mapeia o fluxo de 9 estágios de ML em produção e três diferenças estruturais frente ao software tradicional: complexidade de dados, diversidade de perfis e entrelaçamento de módulos).*
- **LEWIS, Patrick et al.** *Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks*. **NeurIPS 2020**. *(Combina memória paramétrica de LLMs com memória não-paramétrica via recuperação vetorial, reduzindo alucinações e permitindo atualização de conhecimento e rastreabilidade de fontes em produtos).*
- **MITCHELL, Margaret et al.** *Model Cards for Model Reporting*. **ACM FAT\* (atual FAccT) 2019**. *(Documentação padronizada de uso pretendido, limitações e desempenho desagregado por subgrupos para transparência de produtos de ML).*

#### d) Materiais Institucionais / Frameworks / Guias Oficiais
- **NIST AI RMF 1.0 (NIST AI 100-1, 2023) & Generative AI Profile (NIST AI 600-1, 2024):** funções *Govern, Map, Measure, Manage* aplicadas ao ciclo de produto de IA (https://www.nist.gov).
- **W3C WCAG (Diretrizes de Acessibilidade para Conteúdo Web) & Políticas de Acessibilidade Digital (`IMD0510` / PPC BIA Seção 5.4):** referência de acessibilidade em interfaces de produtos inteligentes.
- **Projeto Metrópole IA 360 — Trilha FIC IA & Residência em TI:** estrutura de validação técnica e comercial de produtos baseados em IA.

#### e) Fatos-Âncora e Pegadinhas Clássicas de Banca
1. **Fato-Âncora — *Data Drift* vs. *Concept Drift* (Huyen, 2024):** **Data Drift** (*covariate shift*) ocorre quando muda a distribuição das entradas $P(X)$ mantendo-se a relação $P(Y|X)$; **Concept Drift** ocorre quando muda a própria relação entre entradas e rótulos $P(Y|X)$ (ex.: mudança no padrão de fraude ou comportamento do consumidor).
   - *Pegadinha típica:* Inverter as definições de *data drift* e *concept drift* ou afirmar que o simples retreinamento periódico sem rotulagem atualizada resolve *concept drift*.
2. **Fato-Âncora — Métricas em Classes Desbalanceadas:** Em problemas desbalanceados (detecção de fraude, diagnóstico raro), **acurácia global** é enganosa; priorizam-se **Precisão, Revocação (*Recall*), F1-Score e PR-AUC** (mais informativa que ROC-AUC sob desbalanceamento severo), conectadas ao custo de falsos positivos vs. falsos negativos no negócio.
   - *Pegadinha típica:* Recomendar acurácia como métrica principal para bases com 99% de classe negativa.
3. **Fato-Âncora — Estratégias de Implantação Segura (*Shadow*, *Canary*, Teste A/B):** Em **Shadow Deployment**, o novo modelo recebe tráfego real em paralelo sem expor predições ao usuário (zero risco operacional); em **Canary Release**, uma pequena fração controlada do tráfego real recebe as predições para monitoramento gradual; **Testes A/B** medem impacto causal em métricas de negócio entre variantes expostas a grupos randomizados.
   - *Pegadinha típica:* Afirmar que *Shadow Deployment* mede diretamente a reação do usuário às recomendações do novo modelo (não mede, pois a saída não é exibida ao usuário).
4. **Fato-Âncora — Prompting vs. RAG vs. *Fine-Tuning* em Produtos com LLMs:** **Prompt Engineering** é o ponto de partida de menor custo; **RAG** é indicado para injetar **conhecimento dinâmico, proprietário e auditável** com menor alucinação; **Fine-Tuning** é mais adequado para adaptar **estilo, formato, domínio especializado ou comportamento** do modelo, não sendo o melhor substituto de base de dados viva.
   - *Pegadinha típica:* Recomendar *fine-tuning* contínuo como principal mecanismo para manter fatos em tempo real atualizados (quando RAG é a arquitetura indicada).
5. **Fato-Âncora — MLOps vs. DevOps e Dívida Técnica Oculta (Sculley et al., 2015):** MLOps estende CI/CD com **CT (Continuous Training)** e **CM (Continuous Monitoring)** porque um sistema de ML versiona simultaneamente **código, dados e modelos**; o código de ML é uma fração pequena do sistema produtivo cercada por infraestrutura de dados, serving e monitoramento.
   - *Pegadinha típica:* Tratar MLOps apenas como "deploy de container Docker com API REST", omitindo versionamento de datasets, detecção de *training-serving skew* e *feedback loops*.
6. **Fato-Âncora — Segurança de Produtos de IA (Subassunto 2.8):** Produtos com ML/LLM sofrem ameaças distintas de software clássico: **envenenamento de dados (*data poisoning*)**, **ataques adversariais em inferência (*evasion*)**, ***prompt injection* (direto e indireto)** e **extração/vazamento de dados de treinamento**.
   - *Pegadinha típica:* Supor que filtros tradicionais de firewall/SQL injection protegem integralmente contra *prompt injection* indireto em sistemas RAG/agentes.

---

### Ponto 3: Transformação digital e aplicações da Inteligência Artificial
**Prioridade Agente 1:** `Crítica` (**IPP: 89%** — 5º no Ranking) | **Prova Didática:** Direta — Tema 4 (*Transformação digital utilizando IA*) | **Transversais:** T4 | **Subassuntos:** 3.1 a 3.9 | **Fecha Lacuna 1**

#### a) Documentos Oficiais, Legislação e Normas Técnicas
- **Lei nº 14.129, de 29 de março de 2021 — Lei do Governo Digital** `[Complementar Verificado]`: dispõe sobre princípios, regras e instrumentos para o Governo Digital e aumento da eficiência pública via desburocratização, interoperabilidade, dados abertos, laboratórios de inovação e prestação digital de serviços. URL oficial: https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2021/lei/l14129.htm
- **Plano Brasileiro de Inteligência Artificial — PBIA (2024–2028)** `[Complementar Verificado]` — MCTI/CGEE: dedica eixos específicos à **IA no Setor Público** (serviços públicos e políticas baseadas em evidências) e **IA no Setor Produtivo** (saúde, agronegócio, indústria e cidades inteligentes). URL: https://www.gov.br/mcti
- **PPC do BIA (2024)** `[PPC Oficial]`: `IMD1309` (Transformação Digital, 60h — obrigatória no 4º período), `IMD0511` (IA Aplicada à Educação), `IMD0337` (TI Verde), Seção 2.1 (**SmartMetropolis** — cidades inteligentes), Seção 7.3.2 (**BioME** — bioinformática/saúde) e Seção 9.2 (uso de IA no acompanhamento discente).
- **PPC Técnico em IA (2026)** `[PPC Oficial]`: `IMD1096` (manufatura, IoT, comércio eletrônico, jogos), `IMD1098` (saúde, finanças, transporte), `IMD1060` (IA para Jogos, 40h) e `IMD1101` (sustentabilidade).
- **Projeto Metrópole IA 360** `[PPC Oficial]`: Trilha **ConectIA** (integração de IA com Saúde/Medicina, Direito, Educação, Agricultura), capacitação do **Staff UFRN** (gestão administrativa pública) e eixo **Sociedade**.

#### b) Livros-Texto de Referência
- `[Complementar Verificado]` **ROGERS, David L.** *Transformação Digital: Repensando o seu negócio para a era digital*. São Paulo: Autêntica Business, 2017. *(Obra-chave que fecha a Lacuna 1: framework dos 5 domínios — Clientes, Competição, Dados, Inovação e Valor — enfatizando estratégia e cultura acima da tecnologia isolada).*
- `[Complementar Verificado]` **WESTERMAN, George; BONNET, Didier; MCAFEE, Andrew.** *Leading Digital: Turning Technology into Business Transformation*. Boston: Harvard Business Review Press, 2014. *(Pesquisa MIT com >400 empresas tradicionais; conceito de Digital Masters combinando capacidade digital e capacidade de liderança).*
- `[Complementar Verificado]` **DAVENPORT, Thomas H.** *The AI Advantage: How to Put the Artificial Intelligence Revolution to Work*. Cambridge: MIT Press, 2018. *(Abordagem pragmática de adoção de IA em empresas: priorizar ganhos incrementais e processos operacionais reais em vez de "moonshots" desconectados do negócio).*
- `[PPC Oficial]` **MILLINGTON, Ian; FUNGE, John.** *Artificial Intelligence for Games*. 2. ed. Morgan Kaufmann, 2009. *(Citada em `IMD1060` — base para subassunto 3.9: máquinas de estado finito, busca A*/Dijkstra, árvores de comportamento).*
- `[PPC Oficial]` **TAULLI, Tom.** *Introdução à Inteligência Artificial: uma abordagem não técnica*. São Paulo: Novatec, 2019. *(Aplicações setoriais e impacto corporativo; citada em `IMD1098`).*

#### c) Artigos Científicos Seminais e Recentes
- **BENDER, Emily M.; GEBRU, Timnit; MCMILLAN-MAJOR, Angelina; SHMITCHELL, Shmargaret.** *On the Dangers of Stochastic Parrots: Can Language Models Be Too Big?*. **ACM FAccT 2021**. *(Essencial para o subassunto 3.7 — Green AI / pegada de carbono e custos ambientais de grandes modelos vs. ganhos de transformação digital).*
- **BUOLAMWINI, Joy; GEBRU, Timnit.** *Gender Shades: Intersectional Accuracy Disparities in Commercial Gender Classification*. **FAT\* 2018** (PMLR). *(Referência crítica para aplicações em segurança pública, saúde e setor público sob análise de riscos e equidade — subassuntos 3.2, 3.3 e 3.8).*
- **AVILA, C. et al. (2016)** e **BULCÃO, J. et al. (2021)** `[PPC Oficial]` *(referências de aplicação de computação/tecnologia na educação básica vinculadas ao IMD/RN — `IMD1107`/`IMD1108`).*

#### d) Materiais Institucionais / Frameworks / Guias Oficiais
- **SmartMetropolis (IMD/UFRN):** iniciativa institucional de Cidades Inteligentes citada no PPC do BIA (Seção 2.1), integrando IoT, dados urbanos e serviços públicos.
- **BioME (Núcleo de Bioinformática do IMD/UFRN):** plataforma institucional para pesquisa e aplicação de IA em saúde e dados biológicos (PPC BIA Seção 7.3.2).
- **Portal Governo Digital (MGI / Governo Federal):** implementação da Lei nº 14.129/2021 e interoperabilidade de serviços públicos digitais (https://www.gov.br).

#### e) Fatos-Âncora e Pegadinhas Clássicas de Banca
1. **Fato-Âncora — Digitalização (*Digitization* / *Digitalization*) vs. Transformação Digital (Rogers, 2017; Westerman et al., 2014):** *Digitization* converte registros analógicos em digitais; *Digitalization* otimiza processos existentes com tecnologia; **Transformação Digital** redefine **estratégia, cultura, proposta de valor e modelo operacional/de negócio** centrados em dados e no usuário/cidadão.
   - *Pegadinha típica:* Reduzir Transformação Digital à compra de licenças de software, migração para nuvem ou digitalização de formulários em PDF sem mudança cultural e de processos.
2. **Fato-Âncora — Os 5 Domínios da Transformação Digital (Rogers, 2017):** **Clientes** (redes dinâmicas), **Competição** (plataformas/coopetição), **Dados** (ativo estratégico), **Inovação** (experimentação rápida) e **Valor** (adaptação contínua da proposta de valor).
   - *Pegadinha típica:* Substituir um dos domínios estratégicos por "Infraestrutura de Hardware" ou afirmar que Rogers prioriza planos quinquenais rígidos em vez de experimentação rápida.
3. **Fato-Âncora — IA no Setor Público e Lei nº 14.129/2021:** A transformação digital pública exige conciliar **eficiência/automação** com **transparência, interoperabilidade, acessibilidade, proteção de dados (LGPD) e não-discriminação** — nunca suprimindo direitos do cidadão que não possui acesso digital.
   - *Pegadinha típica:* Propor a substituição total do atendimento humano por sistemas automatizados opacos sem garantia de revisão humana ou acessibilidade.
4. **Fato-Âncora — Duplo Impacto Ambiental da IA (*Green AI* vs. *Red AI*, Subassunto 3.7):** A IA simultaneamente **viabiliza sustentabilidade** (otimização energética, agricultura de precisão, monitoramento ambiental) e **gera elevado impacto ambiental** (consumo energético e hídrico de datacenters no treinamento e inferência em escala de LLMs).
   - *Pegadinha típica:* Apresentar a IA como intrinsecamente "neutra em carbono" ou ignorar o custo energético acumulado da fase de inferência em produção.
5. **Fato-Âncora — Aplicações de Alto Risco em Saúde, Educação e Direito:** O uso de IA em diagnóstico clínico, seleção/avaliação educacional e decisões judiciais exige **validação rigorosa no domínio, explicabilidade, supervisão humana (*human-in-the-loop*) e conformidade regulatória**, sendo enquadrado como alto risco no EU AI Act e no PL 2338/2023.
   - *Pegadinha típica:* Equiparar o rigor regulatório de um sistema de recomendação de filmes ao de um sistema de triagem clínica ou jurimetria decisória.

---

### Ponto 4: Concepção, arquitetura e desenvolvimento de soluções baseadas em Inteligência Artificial
**Prioridade Agente 1:** `Crítica` (**IPP: 95%** — **1º no Ranking**) | **Prova Didática:** Direta — Tema 3 (*Arquitetura e desenvolvimento de soluções baseadas em IA*) | **Transversais:** T1, T2, T6 | **Subassuntos:** 4.1 a 4.11

#### a) Documentos Oficiais, Legislação e Normas Técnicas
- **Edital nº 109/2026-PROGESP — Anexo II** `[PPC Oficial]`: Ponto 4 da Prova Escrita e Tema 3 da Prova Didática (maior IPP do concurso — 95%).
- **PPC Técnico em IA (2026)** `[PPC Oficial]`: 460h diretas nas disciplinas técnicas (`IMD1096` IA Aplicada, `IMD1097` Python, `IMD1098` Intro IA, `IMD1099` Matemática Aplicada à IA, `IMD1100` Aprendizado de Máquina, `IMD1102` Aprendizado Profundo, `IMD1103` PLN, `IMD1104` Aprendizado por Reforço, `IMD1105` IA Generativa).
- **PPC do BIA (2024)** `[PPC Oficial]`: >700h em componentes estruturantes (`IMD3001`–`IMD3005`, `IMD1103` RL, `IMD1107` PLN, `IMD1108` Visão Computacional, `IMD1114` Deep Learning, `IMD1116` HPC, `IMD1130` NoSQL, `IMD1151`–`1153`, `IMD0503` Requisitos, `DIM0514` Arquitetura de Software, `IMD3011` Datacentric AI).
- **ACM / IEEE-CS Computing Curricula (CC2005 e CS2013)** `[PPC Oficial]` e **Resolução CNE/CES nº 5/2016** `[PPC Oficial]`: diretrizes curriculares de Computação que fundamentam os eixos de algoritmos, engenharia de software e sistemas inteligentes no BIA.

#### b) Livros-Texto de Referência
- `[PPC Oficial]` **GOODFELLOW, Ian; BENGIO, Yoshua; COURVILLE, Aaron.** *Deep Learning*. Cambridge: MIT Press, 2016. *(Citada em 5 disciplinas do PPC Técnico: `IMD1099`, `IMD1102`, `IMD1103`, `IMD1104`, `IMD1105`).*
- `[PPC Oficial]` **GÉRON, Aurélien.** *Mãos à Obra: Aprendizado de Máquina com Scikit-Learn, Keras & TensorFlow*. São Paulo: Novatec, 2021. *(Citada em `IMD1100` e `IMD1102`).*
- `[PPC Oficial]` **FACELI, Katti; LORENA, Ana Carolina; GAMA, João; ALMEIDA, Tiago; CARVALHO, André C. P. L. F.** *Inteligência Artificial: Uma Abordagem de Aprendizado de Máquina*. LTC, 2020/2021. *(Obra-base de ML clássico e avaliação experimental).*
- `[PPC Oficial]` **HUYEN, Chip.** *Projetando Sistemas de Machine Learning*. Alta Books, 2024. *(Arquitetura de dados, ETL, feature stores, batch vs. online serving, otimização de inferência e MLOps).*
- `[PPC Oficial]` **FOSTER, David.** *Generative Deep Learning*. O'Reilly Media, 2023. *(VAEs, GANs, Diffusion, Transformers e modelos generativos — `IMD1105`).*
- `[PPC Oficial]` **TUNSTALL, Lewis; VON WERRA, Leandro; WOLF, Thomas.** *Natural Language Processing with Transformers*. O'Reilly Media, 2022. *(Hugging Face, BERT, GPT, fine-tuning e otimização — `IMD1103`, `IMD1105`).*
- `[PPC Oficial]` **VAJJALA, Sowmya et al.** *Practical Natural Language Processing*. O'Reilly Media, 2020. *(Pipelines de PLN em produção — `IMD1103`).*
- `[PPC Oficial]` **LAPAN, Maxim.** *Deep Reinforcement Learning Hands-On*. Packt Publishing. *(Citada em `IMD1104` — MDPs, DQN, Policy Gradients).*
- `[Complementar Verificado]` **SUTTON, Richard S.; BARTO, Andrew G.** *Reinforcement Learning: An Introduction*. 2. ed. Cambridge: MIT Press, 2018. *(Referência acadêmica canônica mundial de Aprendizado por Reforço).*
- `[PPC Oficial]` **DEISENROTH, Marc Peter; FAISAL, A. Aldo; ONG, Cheng Soon.** *Mathematics for Machine Learning*. Cambridge University Press, 2020. *(Álgebra Linear, Cálculo Vetorial, Probabilidade e Otimização — `IMD1099`).*
- `[PPC Oficial]` **JAMES, Gareth; WITTEN, Daniela; HASTIE, Trevor; TIBSHIRANI, Robert; TAYLOR, Jonathan.** *An Introduction to Statistical Learning with Applications in Python (ISLP)*. Springer, 2023. *(Modelagem estatística, viés-variância, reamostragem e regularização — `IMD1099`).*
- `[PPC Oficial]` **DOWNEY, Allen B.** *Pense em Python* (2. ed., Novatec, 2016); **MENEZES, Nilo Ney Coutinho.** *Introdução à Programação com Python* (3. ed., Novatec, 2019); **RAMALHO, Luciano.** *Python Fluente* (Novatec, 2015). *(Base de engenharia em Python — `IMD1097`).*

#### c) Artigos Científicos Seminais e Recentes
- **VASWANI, Ashish et al.** *Attention Is All You Need*. **NeurIPS 2017**. *(Self-Attention, Multi-Head Attention, Positional Encoding, arquitetura Encoder-Decoder Transformer).*
- **DEVLIN, Jacob; CHANG, Ming-Wei; LEE, Kenton; TOUTANOVA, Kristina.** *BERT: Pre-training of Deep Bidirectional Transformers for Language Understanding*. **NAACL-HLT 2019**. *(Encoder bidirecional com Masked Language Modeling — referência para tarefas discriminativas de PLN e embeddings contextuais).*
- **LEWIS, Patrick et al.** *Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks*. **NeurIPS 2020**. *(Arquitetura RAG com recuperação densa vetorial + geração condicionada).*
- **HU, Edward J.; SHEN, Yelong; WALLIS, Phillip; ALLEN-ZHU, Zeyuan; LI, Yuanzhi; WANG, Shean; WANG, Lu; CHEN, Weizhu.** *LoRA: Low-Rank Adaptation of Large Language Models*. **ICLR 2022**. *(PEFT: congela os pesos pré-treinados e treina matrizes de decomposição de posto baixo sem adicionar latência na inferência — essencial para o subassunto 4.6).*
- **GOODFELLOW, Ian et al.** *Generative Adversarial Nets* (**NeurIPS 2014**) e **HO, Jonathan; JAIN, Ajay; ABBEEL, Pieter.** *Denoising Diffusion Probabilistic Models* (**NeurIPS 2020**). *(Arquiteturas centrais de IA generativa visual).*
- **SCULLEY, D. et al.** *Hidden Technical Debt in Machine Learning Systems* (**NeurIPS 2015**) e **AMERSHI, Saleema et al.** *Software Engineering for Machine Learning: A Case Study* (**ICSE 2019**). *(Engenharia de software e arquitetura de sistemas de ML — subassuntos 4.5 e 4.9).*

#### d) Materiais Institucionais / Frameworks / Guias Oficiais
- **NPAD / IMD / UFRN** (https://npad.imd.ufrn.br): referência institucional para arquiteturas HPC e treinamento distribuído em GPUs.
- **Ecossistema técnico oficial citado nos PPCs (`IMD1097`–`IMD1105`):** Python, NumPy, Pandas, SciPy, Matplotlib/Seaborn, Scikit-Learn, TensorFlow/Keras, PyTorch, NLTK, SpaCy e Hugging Face Transformers.

#### e) Fatos-Âncora e Pegadinhas Clássicas de Banca
1. **Fato-Âncora — Vazamento de Dados (*Data Leakage*) na Validação Experimental:** Normalização, imputação de valores ausentes, seleção de atributos e balanceamento (ex.: SMOTE) devem ser ajustados **exclusivamente no conjunto de treino** (ou dentro de cada *fold* na validação cruzada) e apenas *aplicados* à validação/teste; ajustá-los no dataset inteiro antes do *split* contamina a avaliação e infla artificialmente o desempenho.
   - *Pegadinha típica:* Propor aplicar `StandardScaler` ou SMOTE em todo o conjunto de dados antes de dividir em treino e teste para "garantir consistência estatística".
2. **Fato-Âncora — Trade-off Viés–Variância e Regularização:** **Alto viés** associa-se a *underfitting* (modelo simples demais); **alta variância** associa-se a *overfitting* (modelo memoriza ruído do treino). Regularização **L1 (Lasso)** induz esparsidade (zera coeficientes, fazendo seleção de variáveis), enquanto **L2 (Ridge)** encolhe coeficientes suavemente sem zerá-los exatamente; em redes profundas, somam-se *dropout*, *early stopping* e *data augmentation*.
   - *Pegadinha típica:* Trocar os efeitos de L1 e L2 ou afirmar que adicionar mais camadas/parâmetros corrige *overfitting*.
3. **Fato-Âncora — Arquiteturas: CNN vs. RNN/LSTM vs. Transformer (Encoder vs. Decoder):** **CNNs** exploram localidade espacial e compartilhamento de pesos (visão computacional); **RNNs/LSTMs** processam sequências passo a passo (sofrem gargalo de paralelização e dependências muito longas); **Transformers** usam autoatenção paralelizável — arquiteturas **Encoder-only** (BERT) destacam-se em compreensão/classificação/NER bidirecional, enquanto **Decoder-only** (família GPT) dominam geração autorregressiva.
   - *Pegadinha típica:* Afirmar que o mecanismo de autoatenção do Transformer tem complexidade linear $O(n)$ em relação ao comprimento da sequência (a autoatenção padrão é **quadrática $O(n^2)$** em memória e computação).
4. **Fato-Âncora — LoRA (Hu et al., 2022) e Otimização de Inferência (Subassuntos 4.6 e 4.11):** **LoRA** reduz drasticamente os parâmetros treináveis e a memória de GPU mantendo pesos-base congelados, podendo fundir as matrizes de baixa ordem aos pesos originais **sem aumentar a latência de inferência**. Para compressão em produção: **Quantização** reduz precisão numérica (ex.: FP32 → INT8/INT4); **Poda (*Pruning*)** remove pesos/neurônios menos relevantes; **Destilação (*Knowledge Distillation*)** treina um modelo menor (*student*) para imitar um modelo maior (*teacher*).
   - *Pegadinha típica:* Afirmar que LoRA necessariamente adiciona sobrecarga permanente de latência em produção ou confundir destilação com quantização.
5. **Fato-Âncora — Aprendizado por Reforço (MDP, *Value-Based* vs. *Policy-Based*):** Um MDP é definido por $(S, A, P, R, \gamma)$; métodos ***value-based*** (Q-Learning, DQN) estimam funções de valor ($Q(s,a)$) e derivam a política indiretamente (ex.: $\varepsilon$-greedy), enquanto métodos ***policy-based*** (*Policy Gradients*, REINFORCE) otimizam diretamente a política parametrizada $\pi_\theta(a|s)$, lidando naturalmente com espaços de ação contínuos e políticas estocásticas (e *Actor-Critic*/PPO combinam ambos).
   - *Pegadinha típica:* Classificar Q-Learning/DQN como método *on-policy* ou *policy-based* (Q-Learning é ***off-policy* e *value-based***).
6. **Fato-Âncora — Inferência *Batch* vs. *Online* (Huyen, 2024):** **Batch prediction** pré-computa previsões em lote (otimiza *throughput*, menor custo, adequado a recomendações periódicas ou escoragem diária); **Online/Real-time prediction** gera predições sob demanda (otimiza **latência**, indispensável para detecção de fraude no ato da transação ou assistentes conversacionais).
   - *Pegadinha típica:* Escolher inferência *batch* para casos que exigem resposta em milissegundos baseada no contexto imediato da requisição.

---

### Ponto 5: Gestão da inovação e ecossistemas de inovação
**Prioridade Agente 1:** `Média-Alta` (**IPP: 67%** — 9º no Ranking) | **Prova Didática:** Transversal aos Temas 1 e 6 | **Transversais:** T5 | **Subassuntos:** 5.1 a 5.8 | **Fecha Lacuna 2**

#### a) Documentos Oficiais, Legislação e Normas Técnicas
- **Marco Legal da Ciência, Tecnologia e Inovação:** **Lei nº 10.973/2004** (Lei de Inovação — https://www.planalto.gov.br/ccivil_03/leis/2004/l10973.htm), alterada pela **Lei nº 13.243/2016** (https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2016/lei/l13243.htm) e regulamentada pelo **Decreto nº 9.283/2018** (https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/decreto/d9283.htm) `[Complementar Verificado]`. *(Base jurídica para ambientes promotores da inovação, parques tecnológicos, incubadoras, ICTs, Fundações de Apoio e parcerias P&D&I).*
- **Política de Inovação da UFRN — Resolução nº 005/2022-CONSEPE** `[Complementar Verificado]` (e marco histórico da criação do NIT via Res. nº 04/2007-CONSUNI): normatiza inovação, parcerias estratégicas e relacionamento da UFRN com o setor produtivo (https://agir.ufrn.br).
- **Resolução nº 114/2013-CONSEPE/UFRN** `[PPC Oficial]`: Programa de Incubadoras de Empresas da UFRN (base institucional da **Inova Metrópole**, capacidade para 50 empresas).
- **Resoluções CONSUNI nº 003/2011, nº 002/2012 e nº 031/2015** `[PPC Oficial]`: institucionalização do IMD como Unidade Acadêmica Especializada da UFRN.
- **Projeto Metrópole IA 360** `[PPC Oficial]` e **PPC BIA (Seções 2.1, 4.1, 5.1, 5.2, 7.3.2, `IMD3006`)** `[PPC Oficial]`: arquitetura do ecossistema IMD (Metrópole Parque — 128 empresas e ~2.800 empregos, Inova Metrópole, Residência em TI / AvançaIA 1.800h, núcleos integradores nIACD, NPAD, SETE, nPITI, BioME, e apoio de FINEP/MCTI, FAPERN e FUNPEC).

#### b) Livros-Texto de Referência
- `[Complementar Verificado]` **CHESBROUGH, Henry W.** *Open Innovation: The New Imperative for Creating and Profiting from Technology*. Boston: Harvard Business School Press, 2003. *(Obra fundadora do paradigma de Inovação Aberta — fluxos outside-in e inside-out — fecha Lacuna 2).*
- `[Complementar Verificado]` **TIDD, Joe; BESSANT, John.** *Gestão da Inovação*. Porto Alegre: Bookman (5ª ed., 2015; edições clássicas também com Keith Pavitt). *(Manual canônico sobre inovação como processo gerencial — busca, seleção, implementação e captura de valor — e os 4Ps: Produto, Processo, Posição e Paradigma — fecha Lacuna 2).*
- `[Complementar Verificado]` **CHRISTENSEN, Clayton M.** *The Innovator's Dilemma: When New Technologies Cause Great Firms to Fail*. Boston: Harvard Business School Press, 1997. *(Teoria clássica da inovação sustentadora vs. inovação disruptiva).*

#### c) Artigos Científicos Seminais e Recentes
- **ETZKOWITZ, Henry; LEYDESDORFF, Loet.** *The dynamics of innovation: from National Systems and "Mode 2" to a Triple Helix of university–industry–government relations*. **Research Policy**, v. 29, n. 2, p. 109–123, 2000. *(Artigo seminal da Hélice Tripla e da universidade empreendedora).*
- **CARAYANNIS, Elias G.; CAMPBELL, David F. J.** *'Mode 3' and 'Quadruple Helix': toward a 21st century fractal innovation ecosystem*. **International Journal of Technology Management**, v. 46, n. 3/4, p. 201–234, 2009. *(Expande a Hélice Tripla para a **Quádrupla Hélice**, incorporando sociedade civil, cultura e mídia — alinhado exatamente à capa e missão do Projeto Metrópole IA 360: "educação, inovação, indústria e sociedade").*

#### d) Materiais Institucionais / Frameworks / Guias Oficiais
- **OCDE; Eurostat. *Oslo Manual 2018: Guidelines for Collecting, Reporting and Using Data on Innovation* (4ª edição)** `[Complementar Verificado]`: padrão internacional para mensuração e tipologia de inovação (amplamente difundido no Brasil por FINEP/FIESP/SENAI).
- **Portal do IMD / Metrópole Parque / Inova Metrópole:** https://www.imd.ufrn.br e **AGIR/UFRN:** https://agir.ufrn.br
- **Escala TRL (*Technology Readiness Levels* 1–9):** padrão internacional (NASA/ISO 16290) usado por agências de fomento (FINEP/CNPq) para avaliar maturidade tecnológica da pesquisa básica (TRL 1–3) ao protótipo validado (TRL 4–6) e operação comercial em ambiente real (TRL 7–9).

#### e) Fatos-Âncora e Pegadinhas Clássicas de Banca
1. **Fato-Âncora — Mudança de Tipologia no Manual de Oslo (3ª ed. 2005 vs. 4ª ed. 2018):** Enquanto a 3ª edição (2005) dividia inovação em 4 tipos (produto, processo, marketing e organizacional), a **4ª edição (2018)** consolidou a taxonomia em **dois grandes tipos principais**: **Inovação de Produto** (bens ou serviços) e **Inovação de Processo de Negócio** (que engloba produção, distribuição, marketing/vendas, TI, administração e práticas organizacionais), ampliando também o escopo para o setor de serviços e setor público.
   - *Pegadinha típica:* Cobrar como atualizada a classificação de 2005 ou afirmar que o Manual de Oslo (2018) se restringe à indústria manufatureira.
2. **Fato-Âncora — Invenção vs. Inovação:** **Invenção** é a criação de uma nova ideia, método ou protótipo técnico; **Inovação** exige **implementação efetiva / disponibilização ao mercado ou adoção pela sociedade/organização**, gerando valor econômico ou social.
   - *Pegadinha típica:* Equiparar o depósito de patente ou publicação de artigo científico, por si só, a uma inovação concluída.
3. **Fato-Âncora — Inovação Aberta (*Outside-In* vs. *Inside-Out* — Chesbrough, 2003):** *Outside-in* (entrada) incorpora conhecimento, tecnologias, *hackathons* e parcerias externas para acelerar a inovação interna; *Inside-out* (saída) leva ativos internos subutilizados ao mercado por meio de licenciamento, *spin-offs* ou código aberto.
   - *Pegadinha típica:* Confundir **Inovação Aberta** com "software gratuito/open source sem propriedade intelectual" — na obra de Chesbrough, a **gestão ativa de PI** é componente estratégico da inovação aberta.
4. **Fato-Âncora — Tríplice vs. Quádrupla Hélice e o Ecossistema IMD:** A **Tríplice Hélice** (Etzkowitz & Leydesdorff, 2000) articula Universidade–Indústria–Governo; a **Quádrupla Hélice** (Carayannis & Campbell, 2009) adiciona explicitamente a **Sociedade Civil** — exatamente o arranjo do IMD/UFRN no **Metrópole IA 360** (UFRN/IMD + Metrópole Parque/empresas + Governo/FINEP/FAPERN + Sociedade/Extensão).
   - *Pegadinha típica:* Tratar o papel da universidade na Hélice Tripla como meramente passivo (pesquisa básica isolada), ignorando o conceito de universidade empreendedora.
5. **Fato-Âncora — Ambidestria Organizacional e Inovação Disruptiva (Christensen, 1997):** **Ambidestria** é a capacidade simultânea de *explotação* (otimizar negócios/operações atuais) e *exploração* (buscar novas oportunidades radicais/emergentes). Já a **Inovação Disruptiva** (Christensen) geralmente nasce atendendo segmentos negligenciados ou de menor margem com soluções inicialmente mais simples/baratas, evoluindo até deslocar incumbentes — não significa simplesmente "qualquer tecnologia cara e revolucionária".
   - *Pegadinha típica:* Usar "disruptiva" como sinônimo genérico de "tecnologicamente avançada/radical de alto custo" (erro clássico frente à definição de Christensen).

---

### Ponto 6: Metodologias ágeis para desenvolvimento de projetos de inovação
**Prioridade Agente 1:** `Altíssima` (**IPP: 82%** — 6º no Ranking) | **Prova Didática:** Direta — Tema 5 (*Metodologias ágeis aplicadas ao desenvolvimento de soluções em IA*) | **Transversais:** T2, T7 | **Subassuntos:** 6.1 a 6.9 | **Fecha Lacuna 3**

#### a) Documentos Oficiais, Legislação e Normas Técnicas
- **Edital nº 109/2026-PROGESP — Anexo II** `[PPC Oficial]`: Ponto 6 da Prova Escrita e Tema 5 da Prova Didática.
- **PPC do BIA (2024)** `[PPC Oficial]`: `IMD1306` (Gestão de Projetos e Metodologias Ágeis, 60h — obrigatória no 7º período), `DIM0518` (Planejamento e Gerenciamento de Projetos), `DIM0529` (Desenvolvimento em Times, 60h), `IMD3005` (MLOps), `IMD3010` (Liderança e Gestão de Projetos) e `IMD0411` (Governança e Gestão de TI).
- **Projeto Metrópole IA 360** `[PPC Oficial]`: AvançaIA Módulo 2 (60h — gestão ágil de projetos inovadores em IA), Residência em TI e Hackathons do Metrópole IA.
- **Manifesto para Desenvolvimento Ágil de Software (2001)** `[Complementar Verificado]` — Kent Beck e 16 signatários (4 valores e 12 princípios). URL oficial: https://agilemanifesto.org
- **The Scrum Guide (Edição Novembro/2020)** `[Complementar Verificado]` — Ken Schwaber & Jeff Sutherland (regras oficiais vigentes do framework Scrum). URL oficial: https://scrumguides.org

#### b) Livros-Texto de Referência
- `[Complementar Verificado]` **ANDERSON, David J.** *Kanban: Successful Evolutionary Change for Your Technology Business*. Blue Hole Press, 2010. *(Obra seminal do método Kanban: visualização do fluxo, limites de WIP, gestão de fluxo, *lead time* e *cycle time* — fecha Lacuna 3).*
- `[Complementar Verificado]` **BROWN, Tim.** *Change by Design: How Design Thinking Transforms Organizations and Inspires Innovation*. HarperBusiness, 2009 (ed. brasileira: *Design Thinking: uma metodologia poderosa para decretar o fim das velhas ideias*). *(Base de Design Thinking, empatia, ideação e prototipação — fecha Lacuna 3).*
- `[Complementar Verificado]` **CAROLI, Paulo.** *Lean Inception: Como alinhar pessoas e construir o produto certo*. Editora Caroli. *(Workshop colaborativo que combina Design Thinking e Lean Startup para definir MVP — amplamente adotado no Brasil — fecha Lacuna 3).*
- `[Complementar Verificado]` **RIES, Eric.** *The Lean Startup: How Today's Entrepreneurs Use Continuous Innovation to Create Radically Successful Businesses*. Crown Business, 2011 (ed. brasileira: *A Startup Enxuta*). *(Ciclo Construir–Medir–Aprender, aprendizado validado, MVP e pivotagem — fecha Lacuna 3).*
- `[PPC Oficial]` **HUYEN, Chip.** *Projetando Sistemas de Machine Learning*. Alta Books, 2024. *(Integração de ciclos iterativos de ML, experimentos rápidos e MLOps — `IMD1100`).*

#### c) Artigos Científicos Seminais e Recentes
- **STUDER, Stefan; BUI, Thanh Binh; DRESCHER, Christian; HANUSCHKIN, Alexander; WINKLER, Ludwig; PETERS, Steven; MÜLLER, Klaus-Robert.** *Towards CRISP-ML(Q): A Machine Learning Process Model with Quality Assurance Methodology*. **Machine Learning and Knowledge Extraction**, 2021 (preprint arXiv:2003.05155). *(Estende o CRISP-DM em 6 fases com garantia de qualidade embarcada até o monitoramento e manutenção em produção — referência central para o subassunto 6.1).*
- **SALTZ, Jeffrey S. et al.** *Data-Driven Scrum (DDS)* (pesquisas publicadas a partir de 2019–2022 na literatura de Ciência de Dados Ágil). *(Adapta o Scrum para ciência de dados/IA usando iterações baseadas em capacidade/experimentos e desacoplando a duração da iteração de reuniões fixas, respondendo à imprevisibilidade exploratória de projetos de ML).*
- **AMERSHI, Saleema et al.** *Software Engineering for Machine Learning: A Case Study*. **ICSE 2019**. *(Evidencia por que ciclos lineares falham em ML e demonstra loops de retroalimentação entre coleta de dados, engenharia de atributos, modelagem e monitoramento).*

#### d) Materiais Institucionais / Frameworks / Guias Oficiais
- **The Scrum Guide (2020):** https://scrumguides.org *(3 responsabilizações: Product Owner, Scrum Master, Developers; 5 eventos: Sprint, Sprint Planning, Daily Scrum, Sprint Review, Sprint Retrospective; 3 artefatos com seus 3 compromissos: Product Backlog → Product Goal; Sprint Backlog → Sprint Goal; Increment → Definition of Done).*
- **Microsoft Team Data Science Process (TDSP):** metodologia ágil e iterativa da Microsoft estruturada em fases (Entendimento do Negócio, Aquisição e Compreensão de Dados, Modelagem, Implantação e Aceitação do Cliente), combinando papéis de dados com controle de versão e cadência ágil.
- **Design Sprint (Jake Knapp, 2016) & Duplo Diamante (Design Council):** frameworks de descoberta (*Product Discovery*) e validação rápida de protótipos antes da construção de modelos complexos.

#### e) Fatos-Âncora e Pegadinhas Clássicas de Banca
1. **Fato-Âncora — Atualizações do *Scrum Guide 2020* (Schwaber & Sutherland):** A edição de 2020 substituiu "Development Team" por **Developers** (eliminando subtimes dentro do Scrum Team), substituiu "papéis" (*roles*) por **responsabilizações (*accountabilities*)**, passou a qualificar o time como **autogestionável (*self-managing*)** em vez de apenas auto-organizado, incorporou explicitamente o **Lean Thinking** e introduziu o compromisso **Product Goal** associado ao *Product Backlog*.
   - *Pegadinha típica:* Cobrar regras revogadas do Scrum Guide 2017 (como as "3 perguntas obrigatórias" da *Daily Scrum* ou o termo *Development Team* separado do *Scrum Team*).
2. **Fato-Âncora — Por que o Scrum "puro" gera atrito em Projetos de IA/ML (Studer et al., 2021; Saltz):** Em desenvolvimento de software tradicional, estimar tarefas e entregar código funcional em *sprints* fixos é previsível; em IA, **qualidade dos dados e viabilidade estatística são hipóteses incertas** (um experimento pode não atingir a acurácia mínima). Soluções recomendadas: usar ***time-boxed spikes*** de exploração, integrar **CRISP-ML(Q)** (6 fases com QA até monitoramento) ou **Kanban / Data-Driven Scrum** para pesquisa exploratória + Scrum/CI-CD para engenharia de produto.
   - *Pegadinha típica:* Afirmar que projetos de IA devem usar modelo Cascata (preditivo) devido à incerteza, ou, no extremo oposto, aplicar Scrum rígido exigindo "modelo em produção com acurácia garantida" já na primeira sprint sem *spike* de dados.
3. **Fato-Âncora — Manifesto Ágil (Valores — Beck et al., 2001):** O Manifesto **não elimina** os itens à direita (processos/ferramentas, documentação abrangente, negociação de contratos, seguir um plano), mas declara **valorizar mais** os itens à esquerda (indivíduos e interações, software em funcionamento, colaboração com o cliente, responder a mudanças).
   - *Pegadinha típica:* Afirmar que metodologias ágeis "proíbem documentação" ou "dispensam planejamento" (erro clássico de banca).
4. **Fato-Âncora — Scrum vs. Kanban:** **Scrum** prescreve iterações fixas (*Sprints*), responsabilizações definidas e limita o escopo por sprint; **Kanban** é um método evolutivo de **fluxo contínuo** que **não exige papéis fixos nem sprints**, operando pela visualização do trabalho, **limitação do trabalho em progresso (WIP)** e métricas de fluxo (*Lead Time*, *Cycle Time*, *Throughput*).
   - *Pegadinha típica:* Afirmar que Kanban exige *Product Owner*, *Scrum Master* e *sprints* quinzenais.
5. **Fato-Âncora — MVP de IA no *Lean Startup* (Ries, 2011):** Um MVP em IA **não** precisa começar com redes neurais profundas customizadas; técnicas como **Mágico de Oz (*Wizard of Oz*)**, *baselines* heurísticos/baseados em regras ou protótipos com APIs pré-treinadas permitem validar a hipótese de valor junto ao usuário antes de investir em rotulagem cara e treinamento pesado.
   - *Pegadinha típica:* Definir MVP como "produto incompleto com baixa qualidade técnica" ou exigir treinamento de modelo proprietário antes de validar o problema.

---

### Ponto 7: Empreendedorismo tecnológico, propriedade intelectual e transferência de tecnologia
**Prioridade Agente 1:** `Média-Alta` (**IPP: 63%** — 10º no Ranking) | **Prova Didática:** Transversal aos Temas 2 e 6 | **Transversais:** T1, T5 | **Subassuntos:** 7.1 a 7.9 | **Fecha Lacuna 4**

#### a) Documentos Oficiais, Legislação e Normas Técnicas
- **Lei nº 9.279, de 14 de maio de 1996 — Lei da Propriedade Industrial (LPI)** `[Complementar Verificado]`: patentes de invenção (20 anos) e modelos de utilidade (15 anos), marcas, desenhos industriais e repressão à concorrência desleal (segredo industrial — Art. 195). URL oficial: https://www.planalto.gov.br/ccivil_03/leis/l9279.htm
- **Lei nº 9.609, de 19 de fevereiro de 1998 — Lei de Software** `[Complementar Verificado]`: protege o programa de computador pelo regime de **direito autoral** (50 anos a partir de 1º de janeiro do ano subsequente à publicação ou criação; registro facultativo no INPI). URL oficial: https://www.planalto.gov.br/ccivil_03/leis/l9609.htm
- **Lei nº 9.610, de 19 de fevereiro de 1998 — Lei de Direitos Autorais (LDA)** `[Complementar Verificado]`: proteção de obras intelectuais, bases de dados originais (Art. 7º, XIII) e debates de autoria/uso de obras em treinamento de IA generativa. URL oficial: https://www.planalto.gov.br/ccivil_03/leis/l9610.htm
- **Marco Legal de CT&I — Lei nº 10.973/2004** (https://www.planalto.gov.br/ccivil_03/leis/2004/l10973.htm), **Lei nº 13.243/2016** (https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2016/lei/l13243.htm) e **Decreto nº 9.283/2018** (https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/decreto/d9283.htm) `[Complementar Verificado]`: NITs, transferência de tecnologia, licenciamento com ou sem exclusividade, encomenda tecnológica (ETEC), compartilhamento de laboratórios de ICTs e participação nos ganhos econômicos pelos criadores.
- **Lei Complementar nº 182, de 1º de junho de 2021 — Marco Legal das Startups e do Empreendedorismo Inovador** `[Complementar Verificado]`: definição legal de startups, instrumentos de investimento, *sandbox* regulatório e **Contrato Público para Solução Inovadora (CPSI — Arts. 12 a 15)** com possibilidade de contrato de fornecimento posterior sem nova licitação. URL oficial: https://www.planalto.gov.br/ccivil_03/leis/leis_complementares/lcp182.htm
- **Portaria INPI/PR nº 411, de 23 de dezembro de 2020** `[Complementar Verificado]`: aprova as **Diretrizes de Exame de Pedidos de Patente envolvendo Invenções Implementadas em Computador (IIC)** (em vigor desde 01/01/2021; substituiu a Res. INPI/PR nº 158/2016). Portal: https://www.gov.br/inpi
- **Política de Inovação da UFRN — Resolução nº 005/2022-CONSEPE** `[Complementar Verificado]` e **Resolução nº 114/2013-CONSEPE** (Inova Metrópole) `[PPC Oficial]`.
- **Resolução CNE/CES nº 5/2016** (DCNs Computação — eixo obrigatório de Formação Empreendedora) `[PPC Oficial]`, **PPC BIA (`IMD1301` Empreendedorismo e Formação Empreendedora, 60h)** `[PPC Oficial]` e **Projeto Metrópole IA 360** (FIC IA *Empreendedorismo e Inovação em IA*: 2.000 vagas/ano = 10.000 em 5 anos) `[PPC Oficial]`.

#### b) Livros-Texto de Referência
- `[Complementar Verificado]` **OSTERWALDER, Alexander; PIGNEUR, Yves.** *Business Model Generation: Inovação em Modelos de Negócios*. Rio de Janeiro: Alta Books, 2011 (original 2010). *(Framework Business Model Canvas — 9 blocos — fecha Lacuna 4).*
- `[Complementar Verificado]` **BLANK, Steve; DORF, Bob.** *Startup: Manual do Empreendedor — O guia passo a passo para construir uma grande empresa*. Rio de Janeiro: Alta Books, 2014 (original *The Startup Owner's Manual*). *(Metodologia Customer Development e validação de startups de base tecnológica — fecha Lacuna 4).*
- `[Complementar Verificado]` **RIES, Eric.** *A Startup Enxuta (The Lean Startup)*. 2011. *(Complementa Blank & Dorf na validação de *Product-Market Fit* e modelos de negócio de IA).*

#### c) Artigos Científicos Seminais e Recentes
- **ETZKOWITZ, Henry; LEYDESDORFF, Loet (2000)** *(Research Policy — papel da universidade empreendedora, *spin-offs* acadêmicas e transferência de tecnologia).*
- **CHESBROUGH, Henry W. (2003)** *(gestão estratégica de Propriedade Intelectual como ativo de troca na Inovação Aberta).*
- **Literatura técnico-jurídica INPI / FORTEC sobre Patenteabilidade de IA e Direitos Autorais em IA Generativa** (alinhada à Portaria INPI/PR nº 411/2020 e aos debates do substitutivo do PL 2338/2023 sobre mineração de textos e dados — TDM — e remuneração autoral).

#### d) Materiais Institucionais / Frameworks / Guias Oficiais
- **AGIR/UFRN — Agência de Inovação (NIT da UFRN):** https://agir.ufrn.br *(fluxo institucional de notificação de invenção via SIGAA, registro de software/patentes, vitrine tecnológica, editais de licenciamento e apoio a *spin-offs* acadêmicas).*
- **Portal do INPI (Diretrizes de Exame de IIC e Registro de Programa de Computador):** https://www.gov.br/inpi
- **FORTEC — Fórum Nacional de Gestores de Inovação e Transferência de Tecnologia (com MCTI/AGU):** manuais e guias práticos para NITs sobre redação de patentes, contratos de transferência de tecnologia e acordos de parceria em P&D sob o Marco Legal de CT&I.
- **Inova Metrópole (Incubadora do IMD/UFRN) e Metrópole Parque:** estágios de pré-incubação, incubação, graduação, mentoria e conexão com investidores/stakeholders (Projeto IA 360, p. 7 e 14).

#### e) Fatos-Âncora e Pegadinhas Clássicas de Banca
1. **Fato-Âncora — Software e IA no Regime de Propriedade Intelectual Brasileiro (LPI Art. 10, V; Lei nº 9.609/98; Portaria INPI/PR nº 411/2020):** **Programas de computador em si** e **modelos matemáticos/algoritmos abstratos** **NÃO** são patenteáveis no Brasil (LPI, Art. 10, I e V). O código-fonte/objeto é protegido por **Direito Autoral** (Lei nº 9.609/98, validade de 50 anos, independentemente de registro, sendo o registro no INPI declaratório/probatório). Contudo, uma **Invenção Implementada em Computador (IIC)** — incluindo aplicações de IA/ML — **pode ser patenteada como Patente de Invenção** (nunca Modelo de Utilidade!) se atender a **novidade, atividade inventiva e aplicação industrial**, resolvendo um **problema técnico** com **efeito técnico** (Portaria INPI nº 411/2020).
   - *Pegadinha típica:* Afirmar que "código-fonte de IA é patenteado no INPI", ou o oposto absoluto ("nenhuma invenção que usa IA pode ser patenteada no Brasil"), ou sugerir proteção de IIC como "Modelo de Utilidade".
2. **Fato-Âncora — Segredo Industrial vs. Patente para Pesos e Datasets de IA:** A **patente** exige divulgação pública detalhada da invenção em troca de exclusividade temporária; já conjuntos de dados proprietários, hiperparâmetros e pesos treinados (*closed weights*) frequentemente são protegidos como **segredo de negócio/industrial** (repressão à concorrência desleal, LPI Art. 195) quando a engenharia reversa é difícil e a divulgação comprometeria a vantagem competitiva.
   - *Pegadinha típica:* Afirmar que o segredo industrial exige registro prévio no INPI e tem prazo fixo de 20 anos (não exige registro e dura enquanto o sigilo for mantido).
3. **Fato-Âncora — CPSI no Marco Legal das Startups (LC nº 182/2021, Arts. 12–15):** O **Contrato Público para Solução Inovadora (CPSI)** permite à Administração Pública licitar em modalidade especial para **testar e validar soluções inovadoras** (com risco tecnológico), facultando, após sucesso nos testes, a celebração de **contrato de fornecimento subsequente sem necessidade de nova licitação**.
   - *Pegadinha típica:* Afirmar que o CPSI dispensa totalmente processo seletivo inicial ou que proíbe contratação posterior da solução validada.
4. **Fato-Âncora — Papel do NIT / AGIR na UFRN (Marco Legal CT&I + Res. 005/2022-CONSEPE):** Na UFRN, a **AGIR** atua como o **NIT** obrigatório das ICTs públicas, gerindo política de inovação, proteção de PI (iniciada por notificação de invenção pelos pesquisadores), transferência de tecnologia (licenciamento/cessão) e estímulo a *spin-offs*. Pela Lei nº 10.973/2004 (Art. 13), assegura-se ao criador participação mínima de **5% e máxima de 1/3** nos ganhos econômicos auferidos pela ICT com exploração de criação protegida.
   - *Pegadinha típica:* Afirmar que o docente pesquisador de universidade federal detém titularidade exclusiva individual de invenção desenvolvida com recursos/laboratórios da ICT (a titularidade é da ICT, assegurada participação nos ganhos ao criador).
5. **Fato-Âncora — Propriedade Intelectual na IA Generativa (Subassunto 7.5):** Envolve dois vetores distintos: (i) **entrada (treinamento)** — legalidade do *web scraping* e exceções de *Text and Data Mining (TDM)* frente a direitos autorais (tema central nas emendas do PL 2338/2023); (ii) **saída (geração)** — sob a LDA brasileira (Lei nº 9.610/98), a autoria pressupõe **criação do espírito humano** (pessoa física), gerando debate sobre titularidade de obras puramente autônomas vs. assistidas por IA.
   - *Pegadinha típica:* Afirmar que a legislação brasileira vigente já reconhece personalidade autoral direta a sistemas de IA como autores de obras literárias ou inventores de patentes.

---

### Ponto 8: Ética e aspectos regulatórios relacionados à Inteligência Artificial
**Prioridade Agente 1:** `Alta` (**IPP: 74%** — 8º no Ranking) | **Prova Didática:** Transversal aos Temas 1, 2, 3, 4 e 6 | **Transversais:** T1, T4, T6, T8 | **Subassuntos:** 8.1 a 8.10

#### a) Documentos Oficiais, Legislação e Normas Técnicas
- **Lei nº 13.709, de 14 de agosto de 2018 — LGPD** `[PPC Oficial]` (https://www.planalto.gov.br/ccivil_03/_ato2018-2020/2018/lei/l13709.htm): princípios (Art. 6º: finalidade, adequação, necessidade, transparência, segurança, não discriminação, responsabilização), bases legais, dados sensíveis, anonimização, RIPD e **Art. 20** (direito à revisão de decisões tomadas unicamente com base em tratamento automatizado de dados pessoais).
- **Lei nº 12.965, de 23 de abril de 2014 — Marco Civil da Internet** `[PPC Oficial]` (https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2014/lei/l12965.htm): princípios de privacidade, neutralidade, proteção de dados e responsabilidade no ambiente digital.
- **PL nº 2.338/2023 — Marco Legal da Inteligência Artificial no Brasil (Em Tramitação)** `[Complementar Verificado]`: evoluiu e substituiu o debate inicial do PL 5051/2019 (citado no PPC BIA). **Status real verificado:** aprovado por unanimidade no Senado em **10/12/2024**; remetido à Câmara em **17/03/2025**; regime de urgência aprovado em **16/12/2026** (298x154), com votação em Plenário da Câmara adiada para **fevereiro de 2027** (relator Dep. Aguinaldo Ribeiro; depois ainda retornará ao Senado se alterado). Estrutura baseada em direitos, classificação de riscos, avaliação de impacto algorítmico, governança e dispositivos sobre direitos autorais/remuneração. Portais oficiais: https://www25.senado.leg.br e https://www.camara.leg.br
- **Estratégia Brasileira de IA — EBIA (2021)** `[PPC Oficial]` & **Plano Brasileiro de IA — PBIA (2024–2028)** `[Complementar Verificado]` — MCTI (https://www.gov.br/mcti).
- **Regulamento (UE) 2024/1689 — *EU Artificial Intelligence Act (EU AI Act)*** `[PPC Oficial + Atualização Verificada]`: assinado em **13/06/2024**, publicado no Jornal Oficial da UE em **12/07/2024**, entrou em vigor em **01/08/2024**. Aplicação escalonada: proibições de risco inaceitável (Art. 5º) e literacia em IA (Art. 4º) em **fev/2025**; regras de GPAI e governança em **ago/2025**; transparência (Art. 50 — marcação de conteúdo sintético) e fiscalização em **ago/2026**; sandboxes em **ago/2027** e obrigações plenas de sistemas de alto risco até **ago/dez 2027**. Portal EUR-Lex: https://eur-lex.europa.eu
- **GDPR (Regulamento UE 2016/679)**, **Declaração de Montreal (2018)**, **Estratégia dos EUA (2020)**, **Diretrizes da China (2021)** e **Diretrizes do Japão** `[PPC Oficial — PPC BIA Seção 2.4.1]`.
- **ISO/IEC 42001:2023 (Artificial Intelligence Management System — AIMS)** `[Complementar Verificado]`: primeira norma internacional certificável de sistema de gestão de IA (https://www.iso.org).
- **PPC Técnico (`IMD1101` IA e Ética, 40h; `IMD1103`; `IMD1105`)** e **PPC BIA (Seção 2.4.1; `IMD1112` Ética e Dados, 60h; `IMD3012` IA, Equidade e Direitos, 60h; `IMD0020`)** `[PPC Oficial]`.

#### b) Livros-Texto de Referência
- `[PPC Oficial]` **COECKELBERGH, Mark.** *Ética na Inteligência Artificial*. São Paulo: Ubu Editora, 1ª ed., 2024. *(Citada em `IMD1101` — fundamentos filosóficos, agência, transparência, responsabilidade e impactos sociais).*
- `[PPC Oficial]` **O'NEIL, Cathy.** *Armas de Destruição Matemática: Como o Big Data Aumenta a Desigualdade e Ameaça a Democracia*. Editora Rua do Sabão, 2021. *(Citada em `IMD1101` — estudos de caso emblemáticos de falhas algorítmicas, opacidade, escala e retroalimentação discriminatória).*
- `[PPC Oficial]` **BAROCAS, Solon; HARDT, Moritz; NARAYANAN, Arvind.** *Fairness and Machine Learning: Limitations and Opportunities*. Cambridge: MIT Press, 2023. *(Citada em `IMD1101` — obra técnica de referência mundial sobre critérios matemáticos de justiça algorítmica e seus teoremas de impossibilidade).*
- `[PPC Oficial]` **DUBBER, Markus D.; PASQUALE, Frank; DAS, Sunit (Eds.).** *The Oxford Handbook of Ethics of AI*. Oxford University Press, 2020. *(Citada em `IMD1101` — governança, direito, responsabilidade civil e direitos humanos).*

#### c) Artigos Científicos Seminais e Recentes
- **RIBEIRO, Marco Tulio; SINGH, Sameer; GUESTRIN, Carlos.** *"Why Should I Trust You?": Explaining the Predictions of Any Classifier*. **ACM SIGKDD 2016**. *(Propôs **LIME** — explicações locais, interpretáveis e agnósticas ao modelo via perturbação local).*
- **LUNDBERG, Scott M.; LEE, Su-In.** *A Unified Approach to Interpreting Model Predictions*. **NeurIPS 2017**. *(Propôs **SHAP** — atribuição aditiva de importância de características fundamentada nos valores de Shapley da teoria dos jogos cooperativos, garantindo acurácia local, ausência e consistência).*
- **GEBRU, Timnit; MORGENSTERN, Jamie; VECCHIONE, Briana; VAUGHAN, Jennifer Wortman; WALLACH, Hanna; DAUMÉ III, Hal; CRAWFORD, Kate.** *Datasheets for Datasets*. **Communications of the ACM**, v. 64, n. 12, p. 86–92, dezembro de 2021 (preprint 2018). *(Padroniza documentação de motivação, composição, coleta, usos recomendados e riscos éticos de datasets).*
- **MITCHELL, Margaret et al.** *Model Cards for Model Reporting*. **ACM FAT\* 2019**. *(Transparência e avaliação desagregada de desempenho entre grupos demográficos).*
- **BUOLAMWINI, Joy; GEBRU, Timnit.** *Gender Shades: Intersectional Accuracy Disparities in Commercial Gender Classification*. **ACM FAT\* 2018** (PMLR). *(Demonstrou disparidades interseccionais de erro de até 34,7% para mulheres de pele escura vs. 0,8% para homens de pele clara em classificadores faciais comerciais).*
- **BENDER, Emily M.; GEBRU, Timnit; MCMILLAN-MAJOR, Angelina; SHMITCHELL, Shmargaret.** *On the Dangers of Stochastic Parrots: Can Language Models Be Too Big?*. **ACM FAccT 2021**. *(Riscos de vieses, toxicidade, ilusão de compreensão semântica e impacto ambiental em LLMs).*

#### d) Materiais Institucionais / Frameworks / Guias Oficiais
- **NIST AI Risk Management Framework 1.0 (NIST AI 100-1, 2023) & Generative AI Profile (NIST AI 600-1, 2024):** framework voluntário estruturado em **4 funções — Govern, Map, Measure, Manage** (https://www.nist.gov).
- **Recomendação da UNESCO sobre a Ética da Inteligência Artificial (2021)** (com ferramentas RAM — *Readiness Assessment Methodology* e EIA — *Ethical Impact Assessment*): primeiro instrumento normativo global de ética em IA adotado por 193 Estados-membros (https://www.unesco.org).
- **Princípios de IA da OCDE (2019; atualizados em maio de 2024):** padrões intergovernamentais centrados no ser humano atualizados para cobrir IA generativa, segurança e transparência (https://oecd.ai).

#### e) Fatos-Âncora e Pegadinhas Clássicas de Banca
1. **Fato-Âncora — Pirâmide de Risco do *EU AI Act* (Regulamento UE 2024/1689):** Classifica sistemas em **4 níveis**: (1) **Risco Inaceitável (Proibidos)** — ex.: pontuação social governamental (*social scoring*), manipulação subliminar nociva, raspagem indiscriminada de rostos para reconhecimento facial; (2) **Alto Risco** — ex.: saúde, seleção/avaliação educacional, crédito, recrutamento, justiça e infraestrutura crítica (exigem gestão de riscos, governança de dados, documentação técnica, supervisão humana e avaliação de conformidade); (3) **Risco Limitado (Transparência — Art. 50)** — ex.: chatbots e *deepfakes*/conteúdo sintético (obrigação de informar/marcar); (4) **Risco Mínimo** — ex.: filtros de spam e IA em jogos (sem obrigações adicionais), além de regras transversais específicas para **Modelos de IA de Propósito Geral (GPAI)**.
   - *Pegadinha típica:* Dizer que o EU AI Act regula "por algoritmo" (ex.: proibindo redes neurais) em vez de regular **por nível de risco e caso de uso**, ou afirmar que o PL 2338/2023 já é lei vigente no Brasil.
2. **Fato-Âncora — Teorema da Impossibilidade de *Fairness* (Barocas, Hardt & Narayanan, 2023):** Critérios matemáticos populares de justiça — **Paridade Demográfica** (independência), **Igualdade de Oportunidades / *Equalized Odds*** (separação) e **Calibração por grupo** (suficiência) — **não podem ser satisfeitos simultaneamente** quando as taxas-base (*base rates*) diferem entre grupos (exceto em classificadores perfeitos ou casos triviais). Além disso, simplesmente remover a variável protegida (*"fairness through unawareness"*) **não elimina discriminação**, devido a variáveis *proxy* (ex.: CEP correlacionado a raça/renda).
   - *Pegadinha típica:* Afirmar que remover colunas como "gênero" ou "raça" do dataset garante um modelo livre de viés discriminatório.
3. **Fato-Âncora — Interpretabilidade Intrínseca vs. XAI *Post-hoc* (LIME e SHAP):** Modelos como regressão linear e árvores rasas são **intrinsecamente interpretáveis**; modelos caixa-preta (redes profundas, ensembles complexos) recorrem a métodos ***post-hoc* agnósticos ao modelo**: **LIME** (Ribeiro et al., 2016) ajusta um modelo substituto linear local em torno de perturbações da instância; **SHAP** (Lundberg & Lee, 2017) usa valores de Shapley da teoria dos jogos garantindo propriedades teóricas de consistência e acurácia local.
   - *Pegadinha típica:* Classificar LIME e SHAP como algoritmos de treinamento de redes neurais ou afirmar que LIME fornece garantias teóricas globais baseadas em valores de Shapley (isso é característica do SHAP).
4. **Fato-Âncora — LGPD (Lei nº 13.709/2018) Aplicada a Sistemas de IA:** O **Art. 20** assegura ao titular o direito de solicitar **revisão de decisões tomadas unicamente com base em tratamento automatizado** que afetem seus interesses (ex.: perfil de crédito, consumo, personalidade), bem como informações claras sobre os critérios utilizados, observados segredos comercial e industrial; dados **anonimizados** não são considerados dados pessoais salvo quando o processo puder ser revertido com esforços razoáveis (Art. 12).
   - *Pegadinha típica:* Afirmar que a LGPD exige obrigatoriamente que a revisão do Art. 20 seja realizada exclusivamente por pessoa natural (a redação atual resultante da Lei nº 13.853/2019 retirou a exigência literal de "pessoa natural" do *caput* do Art. 20, mantendo o direito à revisão!) — **pegadinha jurídica clássica!**
5. **Fato-Âncora — Diferença entre NIST AI RMF, ISO/IEC 42001 e Princípios OCDE/UNESCO:** **OCDE e UNESCO** definem valores éticos e recomendações de política pública; **NIST AI RMF (100-1 e 600-1)** é um framework **voluntário** operacional de gestão de riscos (*Govern, Map, Measure, Manage*); **ISO/IEC 42001:2023** é uma **norma internacional certificável e auditável** para Sistemas de Gestão de IA (AIMS).
   - *Pegadinha típica:* Dizer que o NIST AI RMF é uma lei federal obrigatória ou uma norma certificável ISO.

---

### Ponto 9: Educação a Distância: planejamento de componentes curriculares, produção de materiais didáticos digitais, gravação de videoaulas e utilização de Ambientes Virtuais de Aprendizagem
**Prioridade Agente 1:** `Altíssima` (**IPP: 80%** — 7º no Ranking) | **Prova Didática:** Transversal / Identidade Operacional EBTT | **Transversais:** T3, T7, T8 | **Subassuntos:** 9.1 a 9.10 | **Fecha Lacuna 5**

#### a) Documentos Oficiais, Legislação e Normas Técnicas
- **Lei nº 9.394, de 20 de dezembro de 1996 — LDB** `[PPC Oficial]` (https://www.planalto.gov.br/ccivil_03/leis/l9394.htm), alterada pela **Lei nº 14.645/2023** (https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2023/lei/l14645.htm — articulação da EPT e aproveitamento de saberes).
- **Decreto nº 12.456, de 19 de maio de 2025 — Novo Marco Regulatório da EaD no Ensino Superior** `[Complementar Verificado — Atualização Crítica!]`: **revogou o Decreto nº 9.057/2017** e alterou o Decreto nº 9.235/2017; extingue cursos de graduação 100% remotos e define formatos **Presencial** (mín. 70% presencial), **Semipresencial** (mín. 30% presencial + 20% presenciais ou síncronas mediadas) e **A Distância** (mín. 10% presencial + 10% presenciais ou síncronas mediadas), além de proibir EaD/semipresencial em Medicina, Direito, Odontologia, Enfermagem e Psicologia. URL oficial: https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2025/decreto/D12456.htm
- **Decreto nº 5.154/2004** (Educação Profissional), **Lei nº 11.892/2008** (Rede Federal de EPCT — https://www.planalto.gov.br/ccivil_03/_ato2007-2010/2008/lei/l11892.htm) e **Resolução CNE/CP nº 1/2021** (DCNs Gerais para a Educação Profissional e Tecnológica — EPT) `[PPC Oficial]`.
- **Referenciais de Qualidade para Educação Superior a Distância (MEC/SEED, agosto/2007)** `[Complementar Verificado]`: documento histórico de referência sobre PPP, equipe multidisciplinar, material didático, tutoria, avaliação e polos em EaD.
- **Normativas Internas UFRN/IMD** `[PPC Oficial]`:
  - **Resolução nº 050/2020-CONSEPE:** Regulamento dos Cursos Técnicos da UFRN;
  - **Resolução nº 016/2023-CONSEPE:** Regulamento dos Cursos de Graduação da UFRN;
  - **Resolução nº 026/2024-CONSEPE:** Oferta de carga horária EaD em cursos presenciais de graduação na UFRN;
  - **Resolução Conjunta nº 002/2022-CONSEPE/CONSAD** (e Res. 193/2010-CONSEPE, 027/2019-CONSUNI, 010/2022-CONSEPE): Política de Inclusão e Acessibilidade da UFRN (SIA/CPIA/SAPE);
  - **Lei nº 10.436/2002 e Decreto nº 5.626/2005:** LIBRAS.
- **PPC Técnico em IA (2026 — Seções 10, 11 e 12)** e **PPC BIA (2024 — Seções 5.4, 5.5, 6, 8 e 9)** `[PPC Oficial]`: detalham toda a operação EaD do IMD (Genome, SIGAA, Multiprova, SPM/Markdown, REA, VLibras, papéis docentes e avaliação PV/EV/AP/PP/PO/RA).

#### b) Livros-Texto de Referência
- `[PPC Oficial]` **ROSA, Selma dos Santos.** *Modelos Pedagógicos de EaD: Influências das tecnologias digitais de informação e comunicação*. Jundiaí: Paco Editorial, 2016. *(Citada no PPC Técnico Seções 10.1 e 17 — fundamenta as fases das TDIC na educação).*
- `[PPC Oficial]` **FAVA, Rui.** *Educação 3.0*. São Paulo: Saraiva, 2014. *(Citada no PPC Técnico Seção 10.1 e PPC BIA Seção 2.2 — mediação tecnológica e protagonismo discente).*
- `[PPC Oficial]` **MOREIRA, Marco Antonio.** *Ensino e Aprendizagem: enfoques teóricos*. São Paulo: Editora Moraes, 1985. *(Citada no PPC Técnico Seção 10.1 — Teoria da Aprendizagem Significativa de Ausubel e subsunçores).*
- `[Complementar Verificado]` **MOORE, Michael G.; KEARSLEY, Greg.** *Educação a Distância: Sistemas de Aprendizagem On-line* (ou *Uma Visão Integrada*). São Paulo: Cengage Learning, 3ª ed., 2013. *(Obra clássica sobre visão sistêmica da EaD, divisão de papéis e **Teoria da Distância Transacional**: diálogo, estrutura e autonomia — fecha Lacuna 5).*
- `[Complementar Verificado]` **FILATRO, Andrea; CAVALCANTI, Carolina Costa et al.** *Design Instrucional 4.0: Inovação em Educação Corporativa*. São Paulo: Saraiva Educação, 2019 *(além de FILATRO, Design Instrucional na Prática)*. *(Integra Design Instrucional clássico/ADDIE com Design Thinking, LXD, microaprendizagem, gamificação e learning analytics — fecha Lacuna 5).*
- `[Complementar Verificado]` **BACICH, Lilian; MORAN, José (Orgs.).** *Metodologias Ativas para uma Educação Inovadora: Uma Abordagem Teórico-Prática*. Porto Alegre: Penso, 2018. *(Ensino híbrido, sala de aula invertida, gamificação e papel do professor curador/mediador — fecha Lacuna 5).*

#### c) Artigos Científicos Seminais e Recentes
- `[PPC Oficial]` **FERREIRA, Silvia Roberta.** *A docência na EAD*. Anais do V Seminário Internacional, 2013. *(Citada no PPC Técnico Seções 10.1 e 17 — referência direta do IMD para linguagem dialógica em materiais didáticos digitais e docência compartilhada na EaD).*
- **MOORE, Michael G.** *Theory of Transactional Distance* (em Keegan, D., *Theoretical Principles of Distance Education*, 1993; consolidado em Moore & Kearsley). *(Fundamento teórico central de interação, estrutura e autonomia na EaD).*

#### d) Materiais Institucionais / Frameworks / Guias Oficiais
- **SEDIS/UFRN — Secretaria de Educação a Distância da UFRN:** https://sedis.ufrn.br *(órgão suplementar responsável por políticas de EaD, AVAs, produção de conteúdos multimídia, REA e suporte pedagógico-tecnológico na UFRN).*
- **CAST — *UDL Guidelines 3.0* (Julho/2024):** https://udlguidelines.cast.org *(Desenho Universal para a Aprendizagem — 3 princípios: múltiplos meios de Engajamento, Representação e Ação/Expressão; versão 3.0 reforça identidade, pertencimento e eliminação de barreiras sistêmicas e vieses).*
- **Ecossistema Operacional EaD do IMD/UFRN (`ppc_tecnico.txt` Seções 10–12; `ppc_bia.txt` Seções 5.4–5.5):**
  - **SIGAA** (gestão acadêmica e AVA institucional da UFRN), **Genome** (AVA e acompanhamento de participação/regularidade dos cursos técnicos do IMD), **Multiprova** (plataforma de provas e bancos de questões online), **SPM** (Setor de Produção Multimídia do IMD — autoria em **Markdown**, videoaulas, REA, legendagem, **VLibras** e audiodescrição).

#### e) Fatos-Âncora e Pegadinhas Clássicas de Banca
1. **Fato-Âncora — Papéis Docentes na EaD do IMD (PPC Técnico Seção 12):** O **Professor Formador** (tipicamente docente EBTT) planeja o componente, elabora/atualiza materiais didáticos, grava videoaulas, cria avaliações e orienta pedagogicamente os mediadores; o **Professor Mediador** acompanha diretamente as turmas nos polos/AVA, realiza encontros presenciais/síncronos e corrige atividades sob orientação do Formador; a **Equipe Multidisciplinar** (designers instrucionais, revisores, equipe audiovisual/SPM) assegura qualidade didática, visual e acessibilidade; somam-se **Orientador de Atividades Acadêmicas** e **Acompanhante Acadêmico**.
   - *Pegadinha típica:* Confundir atribuições do Professor Formador com as do Professor Mediador ou supor que o docente EBTT produz sozinho toda a edição audiovisual/diagramação sem a Equipe Multidisciplinar/SPM.
2. **Fato-Âncora — Sistema de Avaliação do Técnico em IA do IMD (Edição 2026 — Seções 10.4 e 11):** Combina instrumentos processuais/formativos e somativos conforme a modalidade da disciplina — **PV** (Participação Virtual, gerada pelo Genome), **EV** (Exercícios no Ambiente Virtual), **AP** (Atividades Presenciais), **PP** (Prova Escrita Presencial), **PO** (Prova Online, substituída por Prova Presencial Escrita nas disciplinas integralmente a distância na edição 2026) e **RA** (Rendimento Acadêmico, peso 100 nas disciplinas presenciais) — exigindo para aprovação no módulo: média ponderada $\ge 5{,}0$, nota mínima $\ge 3{,}0$ em todas as disciplinas e critério de participação (frequência $\ge 75\%$ no semipresencial/presencial ou **PV > 0 e EV > 0** em todas as disciplinas no módulo integralmente a distância, alteração introduzida na edição 2026).
   - *Pegadinha típica:* Afirmar que a avaliação em EaD no IMD se resume a uma única prova somativa presencial final, ignorando o peso obrigatório da participação e exercícios virtuais.
3. **Fato-Âncora — Linguagem Dialógica e Videoaulas (Ferreira, 2013; Filatro; SPM/IMD):** Uma videoaula de qualidade em EaD **não** é a mera gravação de uma aula expositiva presencial de 2 horas; exige **roteirização/*storyboard***, segmentação em blocos curtos (*microlearning*), **linguagem dialógica** voltada diretamente ao estudante, recursos visuais claros e **acessibilidade desde a concepção** (legendas, janela/recurso LIBRAS/VLibras, audiodescrição).
   - *Pegadinha típica:* Defender a gravação contínua sem cortes de aulas presenciais tradicionais como padrão recomendado de videoaula em EaD.
4. **Fato-Âncora — Teoria da Distância Transacional (Moore) e Design Instrucional (ADDIE vs. SAM/DI 4.0):** Na Teoria da Distância Transacional, a "distância" na EaD é **psicológica e comunicacional** (não apenas geográfica), variando inversamente ao **diálogo** e diretamente à rigidez da **estrutura**; quanto maior a distância transacional, maior a **autonomia** exigida do aprendiz. No Design Instrucional, o modelo clássico **ADDIE** (*Analysis, Design, Development, Implementation, Evaluation*) é complementado por modelos iterativos/ágeis (SAM / DI 4.0 de Filatro) mais adequados a áreas de rápida obsolescência como IA.
   - *Pegadinha típica:* Definir Distância Transacional como "distância quilométrica entre o polo e a sede da universidade".
5. **Fato-Âncora — Novo Marco Legal da EaD (Decreto nº 12.456/2025) vs. EPT:** O Decreto nº 12.456/2025 **revogou o Decreto nº 9.057/2017** para cursos de **graduação (Ensino Superior)**, vedando graduações 100% remotas e fixando pisos presenciais/síncronos; já os cursos **Técnicos de Nível Médio (EPT)** do IMD seguem a **LDB**, **Lei nº 14.645/2023**, **Resolução CNE/CP nº 1/2021** e **Resolução nº 050/2020-CONSEPE/UFRN**.
   - *Pegadinha típica:* Citar o Decreto nº 9.057/2017 como norma vigente para a EaD no Ensino Superior em 2026 (foi revogado em maio de 2025 pelo Decreto nº 12.456/2025!).

---

### Ponto 10: Projetos integradores em Inteligência Artificial
**Prioridade Agente 1:** `Crítica` (**IPP: 94%** — **2º no Ranking**) | **Prova Didática:** Direta — Tema 6 (*Projetos integradores em IA e inovação tecnológica*) | **Transversais:** T3, T4, T7 | **Subassuntos:** 10.1 a 10.9 | **Fecha Lacuna 5**

#### a) Documentos Oficiais, Legislação e Normas Técnicas
- **Edital nº 109/2026-PROGESP — Anexo II** `[PPC Oficial]`: Ponto 10 da Prova Escrita, Tema 6 da Prova Didática e destaque máximo na Expectativa de Atuação Profissional (*concepção, desenvolvimento e coordenação de projetos integradores, elaboração de roteiros de projetos e orientação de estudantes*).
- **Resolução CNE/CES nº 7, de 18 de dezembro de 2018** `[PPC Oficial]`: Diretrizes para a Extensão na Educação Superior Brasileira — obrigatoriedade mínima de **10% da carga horária total** curricularizada em atividades de extensão (interação dialógica com a sociedade, protagonismo estudantil e indissociabilidade ensino–pesquisa–extensão).
- **Resoluções nº 006/2022 e nº 015/2023-CONSEPE/UFRN** `[PPC Oficial]`: Regulamento de Extensão da UFRN.
- **Resolução CNE/CEB nº 1, de 4 de outubro de 2022** `[Complementar Verificado — complementa CNE/CEB 2021 citado no PPC]`: institui as normas sobre **Computação na Educação Básica — Complemento à BNCC**, estruturada em três eixos (**Pensamento Computacional, Mundo Digital e Cultura Digital**) — base normativa direta das ações extensionistas `IMD1107`/`IMD1108` (Conexão com a Educação Básica).
- **PPC do BIA (2024)** `[PPC Oficial]`: `IMD3000` **Projeto Integrador (300h — substitui o TCC obrigatório)** (Seções 7.3.6 e 7.4.2.3), Extensão Curricularizada `IMD3201`–`IMD3204` (**330h** — Quadro 06, PROEIDI, Trilhas Potiguares) e Seção 9.1 (múltiplos instrumentos avaliativos).
- **PPC Técnico em IA (2026)** `[PPC Oficial]`: **Módulo Integrador (160h)** (Seção 7.5 — TCC com banca, Termos de Compromisso, Seminários de Integração I–III) e `IMD1107`/`IMD1108` (**Conexão com a Educação Básica — 120h** + Atividades Complementares de Extensão).
- **Projeto Metrópole IA 360** `[PPC Oficial]`: Projetos Integradores estruturantes em **TecnoIA (200h)**, **BIA (300h)** e **AvançaIA (90h)**, integrados ao Metrópole Parque, nIACD, NPAD, governo e ONGs.

#### b) Livros-Texto de Referência
- `[Complementar Verificado]` **BENDER, William N.** *Aprendizagem Baseada em Projetos: Educação Diferenciada para o Século XXI*. Porto Alegre: Penso, 2014. *(Obra-chave que fecha a Lacuna 5: fundamentos da ABP/PBL, questão motriz/âncora real, investigação autoral, rubricas, colaboração e apresentação pública de artefatos).*
- `[Complementar Verificado]` **BACICH, Lilian; MORAN, José (Orgs.).** *Metodologias Ativas para uma Educação Inovadora*. Porto Alegre: Penso, 2018. *(Articulação de PBL/ABP, Design Thinking e metodologias ativas no ensino técnico e superior — fecha Lacuna 5).*
- `[PPC Oficial]` **MOREIRA, Marco Antonio.** *Ensino e Aprendizagem: enfoques teóricos*. São Paulo: Moraes, 1985. *(Aprendizagem significativa e superação da aprendizagem mecânica/fragmentada).*
- `[PPC Oficial]` **HUYEN, Chip.** *Projetando Sistemas de Machine Learning*. Alta Books, 2024. *(Estruturação do ciclo técnico ponta a ponta na execução de um Projeto Integrador em IA).*

#### c) Artigos Científicos Seminais e Recentes
- `[PPC Oficial]` **WING, Jeannette M.** *Computational Thinking*. **Communications of the ACM**, v. 49, n. 3, p. 33–35, 2006. *(Citada em `IMD1107`/`IMD1108` — base conceitual dos 4 pilares do Pensamento Computacional: decomposição, reconhecimento de padrões, abstração e algoritmos).*
- `[PPC Oficial]` **AVILA, C.; BORDINI, A.; MARQUES, M.; CAVALHEIRO, S.; FOSS, L.** *Desdobramentos do Pensamento Computacional no Brasil*. Anais do **SBIE**, p. 200–209, 2016. *(Citada em `IMD1107`/`IMD1108`).*
- `[PPC Oficial]` **BULCÃO, J.; MADEIRA, C.; GUIMARÃES, C.; SOUSA, C.** *Formação Continuada de Professores em Pensamento Computacional: Um Relato de Experiência do Programa Norte-rio-grandense de Pensamento Computacional*. Anais do **EduComp**, p. 219–226, 2021. *(Citada em `IMD1107`/`IMD1108` — experiência concreta do próprio IMD/UFRN!).*
- **STUDER, Stefan et al. (2021)** *(CRISP-ML(Q))*, **GEBRU, Timnit et al. (2021)** *(Datasheets for Datasets)* e **MITCHELL, Margaret et al. (2019)** *(Model Cards)*: artefatos técnicos e éticos ideais para compor a documentação exigida em entregas de Projetos Integradores de IA.

#### d) Materiais Institucionais / Frameworks / Guias Oficiais
- `[PPC Oficial]` **CIEB — *Currículo de Referência em Tecnologia e Computação*** (Centro de Inovação para a Educação Brasileira, 2018 — citado em `IMD1107`/`IMD1108`).
- **CAST — *UDL Guidelines 3.0* (2024)** (https://udlguidelines.cast.org): aplicação de múltiplas formas de engajamento e expressão na condução inclusiva de Projetos Integradores e ensino de computação (BNCC Computação + DUA 3.0).
- **Infraestrutura e Parceiros do IMD/UFRN para Projetos Integradores:** **NPAD** (https://npad.imd.ufrn.br — alocação de computação para projetos), **Metrópole Parque / Inova Metrópole** (demandas reais de empresas), **AGIR/UFRN** (https://agir.ufrn.br — acordos de confidencialidade, termos de compromisso e propriedade intelectual com parceiros externos) e **nIACD**.

#### e) Fatos-Âncora e Pegadinhas Clássicas de Banca
1. **Fato-Âncora — Projetos Integradores no Ecossistema IMD / Metrópole IA 360 (Cargas Horárias Oficiais):** No **BIA**, `IMD3000` (Projeto Integrador) tem **300h** e **substitui o TCC tradicional obrigatório**, articulando-se a **330h** de Extensão Curricularizada (`IMD3201`–`IMD3204`, >10% das 3.200h); no **Técnico em IA**, o **Módulo Integrador** soma **160h** (com TCC/banca, seminários de integração e ações extensionistas como `IMD1107`/`IMD1108` — 120h); no **Metrópole IA 360**, há projetos integradores em **TecnoIA (200h)**, **BIA (300h)** e **AvançaIA (90h)**.
   - *Pegadinha típica:* Afirmar que no BIA o Projeto Integrador é uma disciplina optativa adicional ao TCC monográfico tradicional (ele é **obrigatório de 300h e substitui o TCC**!).
2. **Fato-Âncora — ABP/PBL (*Project-Based Learning* vs. *Problem-Based Learning* — Bender, 2014; Bacich & Moran, 2018):** Ambas são metodologias ativas centradas no estudante e em contextos reais; a **Aprendizagem Baseada em Projetos (ABP)** enfatiza a construção colaborativa de um **artefato/produto ou solução concreta** ao longo de um ciclo estruturado com entregas públicas, enquanto a **Aprendizagem Baseada em Problemas** foca primariamente na investigação e resolução conceitual de cenários-problema abertos.
   - *Pegadinha típica:* Reduzir Projeto Integrador a uma "lista de exercícios práticos de programação no final do semestre", sem interdisciplinaridade, problema real ou protagonismo estudantil.
3. **Fato-Âncora — Curricularização da Extensão (Res. CNE/CES nº 7/2018 e Res. 006/2022-CONSEPE):** Exige **mínimo de 10% da carga horária total** dos cursos de graduação em ações que assegurem **interação dialógica com a comunidade externa** (não mera prestação assistencialista unilateral), **protagonismo discente** e impacto social/formativo mensurável.
   - *Pegadinha típica:* Contabilizar projetos puramente internos de laboratório sem interlocução com a sociedade externa como "curricularização da extensão".
4. **Fato-Âncora — Avaliação de Projetos Integradores (Processo + Produto + Contribuição Individual):** Avaliar um Projeto Integrador em IA exige **rubricas analíticas transparentes** contemplando competências técnicas (dados, modelo, validação, arquitetura), processuais (gestão ágil, trabalho em equipe, comunicação/escrita científica) e éticas (LGPD, mitigação de viés), combinando **relatórios de acompanhamento, portfólio, autoavaliação, avaliação entre pares e defesa em banca** para assegurar autoria individual e mitigar carona (*free-riding*) ou uso acrítico de IA generativa.
   - *Pegadinha típica:* Avaliar o projeto exclusivamente pela acurácia final do modelo ou atribuir nota única indistinta ao grupo sem verificar contribuição individual e processo.
5. **Fato-Âncora — Governança de Dados Reais e PI em Projetos com Parceiros Externos (Subassunto 10.8):** Ao trazer dados de empresas do Metrópole Parque ou órgãos públicos para projetos discentes, o docente coordenador deve assegurar **anonimização/conformidade com a LGPD**, **termos de compromisso e confidencialidade** e definição prévia de **propriedade intelectual via AGIR/UFRN**, evitando vazamento de dados pessoais ou disputas de titularidade.
   - *Pegadinha típica:* Autorizar estudantes a subir bases reais identificadas de parceiros públicos ou de saúde diretamente em APIs públicas de LLMs ou repositórios públicos no GitHub.

---

## 3. Mapa de Bases Oficiais de Questões e Provas Anteriores Correlatas

O concurso do Edital nº 109/2026-PROGESP é para a carreira **EBTT na UFRN/IMD** com área altamente contemporânea (*Inovação Tecnológica em Inteligência Artificial*). Como não existe um único banco histórico que cubra integralmente a combinação "IA moderna + Inovação/PI + EaD/IMD + Projetos Integradores", a estratégia de excelência para elaborar e calibrar simulados consiste em **triangular 5 bases oficiais correlatas** e adaptá-las ao perfil do edital.

### 3.1 Repositórios e Bases Oficiais Verificadas

| # | Base / Repositório Oficial | Órgão / Entidade | URL Oficial Verificada | Pontos do Edital 109/2026 Mais Aderentes | Tipo de Questão & Valor Estratégico |
| :-: | :--- | :--- | :--- | :---: | :--- |
| **1** | **Portal Comperve — Histórico de Concursos (UFRN / EBTT / Técnico-Administrativos / Docentes)** | Núcleo Permanente de Concursos da UFRN (Comperve) | https://www.comperve.ufrn.br *(Menu: Concursos → Provas / Gabaritos e Expectativas)* | Pontos 4, 6, 8, 9, 10 + Legislação UFRN/EPT | **Ouro regional/institucional:** calibra o estilo textual, o rigor terminológico e o padrão de expectativas de resposta da própria UFRN (inclusive seleções EBTT, EAJ/IMD e editais de EaD/SEDIS). |
| **2** | **POSCOMP — Exame Nacional para Ingresso na Pós-Graduação em Computação** | Sociedade Brasileira de Computação (SBC) | https://www.sbc.org.br *(Seção POSCOMP — histórico de editais e provas)* | Pontos 1, 4 (subassuntos 4.1, 4.2, 4.8, 4.10) e fundamentos de Engenharia de Software/Dados | **Rigor técnico-matemático:** questões objetivas de alto nível acadêmico em Fundamentos da Computação, Matemática (Probabilidade, Álgebra Linear, Otimização) e Tecnologia/IA clássica e ML. |
| **3** | **ENADE — Provas e Gabaritos Oficiais (Computação: Ciência da Computação, Engenharia de Software, Sistemas de Informação, ADS)** | INEP / MEC | https://www.gov.br/inep/pt-br/areas-de-atuacao/avaliacao-e-exames-educacionais/enade/provas-e-gabaritos | Pontos 1, 2, 3, 4, 6, 7, 8, 10 | **Ouro para estudos de caso interdisciplinares e discursivas!** O padrão ENADE cobra asserção-razão, situações-problema reais de mercado/sociedade, ética/LGPD, metodologias ágeis, empreendedorismo e arquitetura de software — formato muito próximo ao esperado de docentes EBTT. |
| **4** | **Provas Anteriores de Concursos para Professor EBTT (Informática / Computação / IA / Ciência de Dados)** | Institutos Federais (IFPR, IFSP, IFPA, IFMT, IFRS, IFG, IFMS, IFRN) e Bancas (Comperve, Funcern, Idecan, Instituto AOCP, Fundatec) | Portais oficiais das bancas e indexadores públicos (ex.: PCI Concursos, QConcursos, TecConcursos — filtrando cargo *Professor EBTT — Informática / IA*) | Pontos 1, 4, 6, 8, 9, 10 (além de LDB, EPT, Lei nº 11.892/2008 e Res. CNE/CP nº 1/2021) | **Aderência direta à carreira EBTT:** mostra como bancas federais articulam conhecimentos específicos de Computação/IA com prática docente na EPT, EaD, avaliação da aprendizagem e projetos integradores. |
| **5** | **Provas Escritas Discursivas e Padrões de Correção em Concursos Docentes de Universidades Federais (MS e EBTT)** | Comissões Examinadoras de Universidades Federais (UFRN, IFs e IFES — editais com prova escrita dissertativa/estudo de caso) | Portal Comperve (https://www.comperve.ufrn.br) e páginas de editais de concursos docentes da UFRN/PROGESP | **Todos os 10 Pontos** (especialmente os 6 pontos sobrepostos à Didática: 4, 10, 1, 2, 3, 6) | **Formato oficial provável da Prova Escrita EBTT/UFRN:** em concursos docentes federais, a Prova Escrita costuma ser **dissertativa/discursiva** sobre 1 ponto sorteado (dos 10 do Anexo II), avaliando domínio conceitual, atualização científica, capacidade de síntese, articulação prática e clareza didática. |

### 3.2 Guia Prático: Como Adaptar Questões Reais ao Edital nº 109/2026-PROGESP

Ao utilizar questões das bases acima como inspiração para gerar novas questões ou simulados inéditos, o gerador deve aplicar **5 regras de adaptação obrigatórias**:

1. **Contextualização Institucional IMD/UFRN (Sem Invenção):** Sempre que a questão abordar ecossistema de inovação, projetos integradores, EaD ou HPC, substitua cenários genéricos por contextos reais e verificáveis do edital — **Metrópole IA 360** (TecnoIA, FIC IA, ConectIA, BIA, AvançaIA), **Metrópole Parque**, **Inova Metrópole**, **NPAD**, **AGIR/UFRN**, **SEDIS/UFRN**, **SIGAA/Genome/Multiprova** e **SPM**.
2. **Atualização Tecnológica (2022–2026):** Questões antigas do POSCOMP ou ENADE (anteriores a 2022) frequentemente focam apenas em busca heurística clássica, sistemas especialistas ou ML tabular isolado. Atualize os cenários para incluir **Transformers, LLMs, RAG, LoRA/PEFT, MLOps (*drift*, *shadow/canary*, CI/CD/CT), Data-Centric AI e XAI (LIME/SHAP)**.
3. **Atualização Normativa Obrigatória:** Nunca reutilize gabaritos antigos que tratem:
   - o **Decreto nº 9.057/2017** como vigente para graduação EaD (revogado pelo **Decreto nº 12.456/2025**);
   - o **EU AI Act** como "proposta em discussão" (já é o **Regulamento (UE) 2024/1689**, em vigor desde 01/08/2024 com fases ativas em 2025–2027);
   - o **PL 5051/2019** como texto principal ou o **PL 2338/2023** como lei já sancionada (em tramitação na Câmara com votação adiada para fev/2027);
   - a **3ª edição do Manual de Oslo (2005)** sem ressalvar a consolidação da **4ª edição (2018)**;
   - o **Scrum Guide 2017** em lugar do **Scrum Guide 2020**;
   - o **Art. 20 da LGPD** exigindo revisão exclusivamente "por pessoa natural" (alterado pela Lei nº 13.853/2019).
4. **Calibração para o Formato Duplo (Objetiva de Alta Complexidade + Discursiva/Estudo de Caso):** Para preparação completa, combine:
   - **Questões Objetivas (estilo ENADE/Comperve/EBTT):** situações-problema contextualizadas, análise de afirmativas I/II/III/IV e asserção-razão que testam pegadinhas reais da Seção 2e;
   - **Questões Discursivas / Espelhos de Prova Escrita (estilo UFRN Docente):** enunciados abrangentes cobrindo um ponto sorteado (ou um cruzamento transversal T1–T8), acompanhados de **espelho de correção detalhado por critérios e pontuação** (domínio técnico-científico, fundamentação normativa/bibliográfica, aplicação ao IMD/EBTT e estruturação didática).
5. **Proporcionalidade Guiada pelo IPP do Agente 1:** Distribua o volume de questões de simulados respeitando o peso estratégico do Ranking Executivo: **~55%** nos 5 pontos Críticos (Pontos 4, 10, 1, 2 e 3), **~25%** nos 2 pontos Altíssima (Pontos 6 e 9), **~10%** no Ponto 8 (Alta) e **~10%** nos Pontos 5 e 7 (Média-Alta), garantindo cruzamentos transversais (T1–T8).

---

## 4. Checklist de Verificação Factual para o Gerador de Questões

Antes de aprovar e publicar qualquer questão (objetiva ou discursiva) ou roteiro de estudo, o agente gerador/revisor **deve validar todos os 15 itens binários** abaixo. A falha em qualquer item crítico (**[BLOQUEANTE]**) obriga revisão imediata antes da entrega.

### Dimensão 1 — Rastreabilidade e Zero Alucinação
- [ ] **[BLOQUEANTE] 1.1 Fonte Explícita de Nível 1, 2 ou 3:** Toda afirmação técnica, jurídica ou institucional do enunciado e do gabarito comentado está ancorada em pelo menos uma referência verificada desta Base (`02_base_conhecimento_referencias.md`) ou da Matriz (`01_matriz_assuntos_probabilidade.md`)?
- [ ] **[BLOQUEANTE] 1.2 Integridade de Citações e Links:** Todos os números de leis, artigos, resoluções, anos de publicação, nomes de autores, venues de artigos e URLs citados conferem exatamente com os registros verificados (nenhum número de artigo, edição ou link foi inferido de memória)?
- [ ] **[BLOQUEANTE] 1.3 Status Legislativo Preciso:** Normas em tramitação (especialmente o **PL nº 2.338/2023**) estão explicitamente identificadas como *projeto de lei em tramitação* e nunca como lei sancionada/vigente?

### Dimensão 2 — Atualidade Normativa e Científica (2024–2026)
- [ ] **[BLOQUEANTE] 2.1 Vigência de EaD / EPT:** A questão respeita a revogação do Decreto nº 9.057/2017 pelo **Decreto nº 12.456/2025** na graduação e distingue corretamente o regime do Ensino Superior do regime da EPT (Res. CNE/CP nº 1/2021, Lei nº 14.645/2023, Res. 050/2020-CONSEPE)?
- [ ] **[BLOQUEANTE] 2.2 Vigência de Regulação de IA:** O **EU AI Act** é citado corretamente como **Regulamento (UE) 2024/1689** (em vigor desde 01/08/2024, com aplicação escalonada 2025–2027), e políticas brasileiras distinguem **EBIA (2021)**, **PBIA (2024–2028)** e **PL 2338/2023**?
- [ ] **2.3 Padrões Técnicos Atualizados:** Referências a **Manual de Oslo (4ª ed. 2018)**, **Scrum Guide (2020)**, **NIST AI RMF (100-1 / 600-1)**, **ISO/IEC 42001:2023**, **Portaria INPI/PR nº 411/2020**, **Res. CNE/CEB nº 1/2022** e **CAST UDL 3.0 (2024)** refletem as versões atualizadas?

### Dimensão 3 — Aderência ao Perfil EBTT / IMD / UFRN
- [ ] **3.1 Mapeamento Curricular Exato:** A questão declara explicitamente o(s) **Ponto(s) do Edital (1–10)**, o(s) **Subassunto(s) (1.1–10.9)** e eventual **Tema Transversal (T1–T8)** cobertos?
- [ ] **[BLOQUEANTE] 3.2 Acurácia Institucional IMD/UFRN:** Nomes, siglas, cargas horárias e papéis institucionais (ex.: `IMD3000` 300h substituindo TCC no BIA; Módulo Integrador 160h no Técnico; PV/EV/AP/PP/PO/RA e Genome; Professor Formador vs. Mediador; AGIR como NIT; SEDIS; NPAD; Metrópole Parque 128 empresas; Inova Metrópole; 7 trilhas do IA 360) coincidem integralmente com os documentos oficiais?
- [ ] **3.3 Perspectiva Docente EBTT:** Nas questões dos Pontos 9, 10 e estudos de caso aplicados, o comando avalia a tomada de decisão de um **docente EBTT** (ensino técnico, graduação, EaD, orientação de projetos e extensão), e não apenas de um desenvolvedor isolado?

### Dimensão 4 — Qualidade Psicométrica e Pegadinhas
- [ ] **[BLOQUEANTE] 4.1 Gabarito Inequívoco (Unicidade):** Em questões objetivas, existe **uma e somente uma** alternativa tecnicamente correta, sem ambiguidade terminológica que permita recurso procedente?
- [ ] **4.2 Distratores Plausíveis e Baseados em Erros Reais:** As alternativas incorretas exploram erros conceituais/pegadinhas reais (Seção 2e) com extensão e estrutura sintática homogêneas, evitando pistas artificiais (ex.: alternativa correta muito mais longa ou palavras absolutas óbvias em todas as erradas)?
- [ ] **4.3 Clareza de Comando:** O enunciado evita negativas duplas desnecessárias e especifica claramente se pede a alternativa **correta** ou **incorreta** (em destaque)?

### Dimensão 5 — Rigor do Gabarito Comentado / Espelho Discursivo
- [ ] **[BLOQUEANTE] 5.1 Justificativa Alternativa por Alternativa:** Em questões objetivas, o comentário justifica por que a alternativa correta é verdadeira **e** aponta o erro factual exato de **cada** alternativa incorreta, citando a fonte correspondente?
- [ ] **5.2 Espelho Objetivo (Discursivas):** Em questões discursivas, o padrão de resposta traz critérios de pontuação explícitos, tópicos obrigatórios, fundamentação teórica/legal esperada e exemplo de resposta-modelo de nota máxima?
- [ ] **5.3 Conexão Didática:** O comentário sintetiza em 1–2 linhas o **fato-âncora** que o candidato deve memorizar para acertar variações futuras daquele mesmo assunto na Prova Escrita e na Prova Didática?

---

### Síntese Quantitativa da Base Verificada

| Categoria de Recurso Curado | Quantidade Verificada | Observação |
| :--- | :---: | :--- |
| **Documentos Oficiais, Leis, Decretos e Resoluções (Nível 1)** | **38+** atos e documentos | Inclui 13 leis/decretos federais com URL direta no Planalto, EU AI Act 2024/1689, PL 2338/2023 (status dez/2026), PBIA 2024–2028, resoluções CNE e normativas UFRN/IMD + 4 fontes-base do edital. |
| **Livros-Texto de Referência (Nível 2)** | **36** obras | **21** obras `[PPC Oficial]` integralmente incorporadas + **15** obras `[Complementar Verificado]` fechando 100% das 5 lacunas da Seção 5.6. |
| **Artigos Científicos Seminais e Recentes (Nível 2)** | **21** artigos | Venues verificados: NeurIPS, ICSE, ICLR, KDD, NAACL-HLT, ACM FAccT/FAT*, CACM, *ACM Computing Surveys*, *Research Policy*, IJTM, SBIE, EduComp, *Machine Learning and Knowledge Extraction*. |
| **Guias Técnicos, Frameworks e Portais Institucionais (Nível 3)** | **18** frameworks/portais | NIST AI 100-1 & 600-1, ISO/IEC 42001, OECD AI Principles (2024), UNESCO, Manual de Oslo 4ª ed., Scrum Guide 2020, Manifesto Ágil, Microsoft TDSP, CAST UDL 3.0, INPI Portaria 411/2020, FORTEC, IMD, NPAD, Metrópole Parque, AGIR/UFRN, SEDIS/UFRN, CIEB. |
| **Fatos-Âncora e Pegadinhas de Banca Curados** | **52** pares fato/pegadinha | Cobertura completa de todos os 10 pontos do edital (5 a 6 por ponto). |
| **Bases Oficiais de Questões e Provas Correlatas** | **5** eixos oficiais | Comperve/UFRN, POSCOMP/SBC, ENADE/INEP, Provas EBTT de IFs e Padrão Discursivo de Universidades Federais, com guia de adaptação em 5 regras. |
