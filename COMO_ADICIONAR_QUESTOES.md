# Como Adicionar Novas Questões ao Projeto (Via Agente ou Navegador)

Este repositório foi estruturado para que você possa **expandir continuamente seu banco de questões** de duas maneiras:

---

## Opção 1 — Pedindo Diretamente ao Agente Aqui no Chat (Recomendado)

Sempre que quiser novas questões publicadas permanentemente no seu GitHub Pages, envie um pedido como:

- *"Adicione 5 questões sobre o Ponto 4 (Transformers, RAG e LoRA) e 5 sobre o Ponto 10 (Projetos Integradores e Extensão) no projeto `simulado-imd-ia-109-2026` e publique no GitHub Pages."*
- *"Crie mais 8 questões inéditas focadas em pegadinhas de EaD do IMD (Ponto 9) e Ética/Regulação (Ponto 8) usando o Prompt 1 + Auditoria do Prompt 3, atualize o `data/questoes.json` e dê push."*

### Protocolo Obrigatório para o Agente Executor
Ao receber um pedido para adicionar questões neste repositório:
1. **Leia as referências oficiais em `docs/`**:
   - `docs/01_matriz_assuntos_probabilidade.md`
   - `docs/02_base_conhecimento_referencias.md`
   - `docs/03_prompt_mestre_questoes.md` (Prompt 1 + Prompt 3)
2. **Inspecione `data/questoes.json`** para descobrir o último `id` (ex.: `Q010`) e `numero` (ex.: `10`) e evitar repetição de cenários já existentes.
3. **Gere e audite** as novas questões respeitando `data/schema.json` (5 alternativas A–E, comentários completos para a correta e todas as 4 incorretas, `fato_ancora`, `fontes_ancora` e travas normativas 2024–2026).
4. **Adicione ao array `questoes` em `data/questoes.json`**, atualize `meta.ultima_atualizacao` e `meta.versao`.
5. **Execute o validador obrigatório**:
   ```bash
   python3 scripts/validar_questoes.py data/questoes.json
   ```
6. **Publique no GitHub Pages**:
   ```bash
   git add data/questoes.json
   git commit -m "feat: adiciona lote de questões (Q011-Q0XX)"
   git push origin main
   ```

---

## Opção 2 — Carregando um Arquivo `.json` Diretamente pela Interface Web

Se você gerar um lote de questões em outra conversa usando o Prompt 1 de `docs/03_prompt_mestre_questoes.md`:
1. Clique em **Carregar Questões** no topo da página do simulado;
2. Faça upload do arquivo `.json` (ou cole o JSON diretamente no campo de texto);
3. O sistema valida o formato, adiciona as novas questões ao seu navegador (`localStorage`) sem apagar seu progresso anterior e disponibiliza um botão para baixar o `questoes.json` consolidado caso queira versionar depois.
