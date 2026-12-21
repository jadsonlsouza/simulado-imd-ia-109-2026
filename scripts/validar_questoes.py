#!/usr/bin/env python3
"""Validador de integridade e acurácia estrutural do banco de questões."""

import json
import re
import sys
from pathlib import Path

VALID_LETTERS = {"A", "B", "C", "D", "E"}
VALID_PRIORITIES = {"Crítica", "Altíssima", "Alta", "Média-Alta", "Média"}
VALID_DIFFICULTIES = {"Intermediária", "Avançada", "Muito Avançada"}


def validate_bank(path: Path) -> list[str]:
    errors: list[str] = []
    if not path.exists():
        return [f"Arquivo não encontrado: {path}"]

    try:
        data = json.loads(path.read_text(encoding="utf-8"))
    except json.JSONDecodeError as exc:
        return [f"JSON inválido em {path}: {exc}"]

    if not isinstance(data, dict) or "meta" not in data or "questoes" not in data:
        return ["Estrutura raiz deve conter 'meta' e 'questoes'."]

    questoes = data["questoes"]
    if not isinstance(questoes, list) or not questoes:
        return ["'questoes' deve ser uma lista não vazia."]

    seen_ids: set[str] = set()
    seen_nums: set[int] = set()

    for idx, q in enumerate(questoes, start=1):
        prefix = f"Questão #{idx} ({q.get('id', 'SEM_ID')})"
        required = [
            "id",
            "numero",
            "lote",
            "ponto",
            "ponto_titulo",
            "subassuntos",
            "prioridade",
            "ipp",
            "dificuldade",
            "bloom",
            "formato",
            "fontes_ancora",
            "enunciado",
            "alternativas",
            "gabarito",
            "comentario",
            "fato_ancora",
        ]
        for field in required:
            if field not in q or q[field] in (None, "", []):
                errors.append(f"{prefix}: campo obrigatório ausente ou vazio '{field}'.")

        qid = q.get("id", "")
        if not re.match(r"^Q\d{3,}$", str(qid)):
            errors.append(f"{prefix}: 'id' deve seguir o padrão Q001, Q002, ... (recebido: {qid!r}).")
        elif qid in seen_ids:
            errors.append(f"{prefix}: 'id' duplicado ({qid}).")
        seen_ids.add(qid)

        num = q.get("numero")
        if not isinstance(num, int) or num < 1:
            errors.append(f"{prefix}: 'numero' deve ser inteiro >= 1.")
        elif num in seen_nums:
            errors.append(f"{prefix}: 'numero' duplicado ({num}).")
        else:
            seen_nums.add(num)

        ponto = q.get("ponto")
        if not isinstance(ponto, int) or not (1 <= ponto <= 10):
            errors.append(f"{prefix}: 'ponto' deve ser inteiro de 1 a 10.")

        if q.get("prioridade") not in VALID_PRIORITIES:
            errors.append(f"{prefix}: prioridade inválida {q.get('prioridade')!r}.")

        if q.get("dificuldade") not in VALID_DIFFICULTIES:
            errors.append(f"{prefix}: dificuldade inválida {q.get('dificuldade')!r}.")

        alts = q.get("alternativas", {})
        if not isinstance(alts, dict) or set(alts.keys()) != VALID_LETTERS:
            errors.append(f"{prefix}: 'alternativas' deve conter exatamente A, B, C, D, E.")
        else:
            for letter, text in alts.items():
                if not isinstance(text, str) or len(text.strip()) < 5:
                    errors.append(f"{prefix}: alternativa {letter} vazia ou muito curta.")

        gab = q.get("gabarito")
        if gab not in VALID_LETTERS:
            errors.append(f"{prefix}: 'gabarito' inválido ({gab!r}).")

        com = q.get("comentario", {})
        if not isinstance(com, dict):
            errors.append(f"{prefix}: 'comentario' deve ser um objeto.")
        else:
            if not isinstance(com.get("correta"), str) or len(com["correta"].strip()) < 20:
                errors.append(f"{prefix}: 'comentario.correta' ausente ou muito curto.")
            inc = com.get("incorretas", {})
            expected_inc = VALID_LETTERS - {gab} if gab in VALID_LETTERS else set()
            if not isinstance(inc, dict) or set(inc.keys()) != expected_inc:
                errors.append(
                    f"{prefix}: 'comentario.incorretas' deve conter exatamente {sorted(expected_inc)}, recebido {sorted(inc.keys()) if isinstance(inc, dict) else type(inc)}."
                )
            else:
                for letter, detail in inc.items():
                    if not isinstance(detail, dict):
                        errors.append(f"{prefix}: comentario.incorretas.{letter} deve ser objeto.")
                        continue
                    if not detail.get("tipo_erro") or not detail.get("explicacao"):
                        errors.append(
                            f"{prefix}: comentario.incorretas.{letter} precisa de 'tipo_erro' e 'explicacao'."
                        )

    return errors


def main() -> int:
    target = Path(sys.argv[1]) if len(sys.argv) > 1 else Path(__file__).resolve().parent.parent / "data" / "questoes.json"
    errors = validate_bank(target)
    if errors:
        print(f"FALHA NA VALIDAÇÃO ({len(errors)} erro(s)):", file=sys.stderr)
        for err in errors:
            print(f"  - {err}", file=sys.stderr)
        return 1

    data = json.loads(target.read_text(encoding="utf-8"))
    print(f"OK: {len(data['questoes'])} questão(ões) validada(s) com sucesso em {target}.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
