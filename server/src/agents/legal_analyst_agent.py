import json
import os
import re
import sys


DEFAULT_LABELS = [
    "criminal complaint or FIR",
    "family dispute",
    "property dispute",
    "consumer complaint",
    "employment dispute",
    "tenant or rent issue",
    "cyber crime",
    "accident compensation",
    "women safety",
    "senior citizen rights",
    "education rights",
    "RTI or government service delay",
]


def read_payload():
    try:
        return json.loads(sys.stdin.read() or "{}")
    except json.JSONDecodeError:
        return {}


def simple_tokens(text):
    return re.findall(r"[A-Za-z0-9]+", text.lower())


def configured_labels():
    labels = [item.strip() for item in os.getenv("LEGAL_ANALYST_LABELS", "").split(",") if item.strip()]
    return labels or DEFAULT_LABELS


def run_transformers_pipeline(text, labels):
    try:
        from transformers import AutoTokenizer, pipeline
    except Exception as exc:
        return None, f"transformers_unavailable:{exc.__class__.__name__}"

    model_name = os.getenv("LEGAL_ANALYST_MODEL", "facebook/bart-large-mnli")
    local_only = os.getenv("TRANSFORMERS_LOCAL_ONLY", "false").lower() == "true"

    try:
        tokenizer = AutoTokenizer.from_pretrained(model_name, local_files_only=local_only)
        classifier = pipeline(
            "zero-shot-classification",
            model=model_name,
            tokenizer=tokenizer,
        )
        result = classifier(text, labels, multi_label=True)
    except Exception as exc:
        return None, f"pipeline_unavailable:{exc.__class__.__name__}"

    scored_labels = [
        {"label": label, "score": round(float(score), 4)}
        for label, score in zip(result.get("labels", []), result.get("scores", []))
    ][:6]

    return {
        "engine": f"transformers:pipeline:zero-shot:{model_name}",
        "labels": scored_labels,
        "tokens": tokenizer.tokenize(text)[:80],
    }, None


def keyword_labels(tokens, labels):
    token_set = set(tokens)
    scored = []

    for label in labels:
        label_tokens = set(simple_tokens(label))
        score = len(token_set & label_tokens) / max(len(label_tokens), 1)
        if score:
            scored.append({"label": label, "score": round(score, 4)})

    return sorted(scored, key=lambda item: item["score"], reverse=True)[:6]


def prompt_hints(task, labels, token_count):
    hints = [
        f"Task requested: {task or 'general analysis'}",
        f"Input token count from local tokenizer: {token_count}",
    ]

    if labels:
        hints.append("Prioritize the highest-scoring labels only if the user facts support them.")

    hints.append("Treat this local analysis as weak signal; final legal reasoning must come from the LLM response.")
    return hints


def main():
    payload = read_payload()
    text = str(payload.get("text") or "").strip()
    task = str(payload.get("task") or "").strip()
    labels = configured_labels()
    tokens = simple_tokens(text)

    transformed, warning = run_transformers_pipeline(text or "legal aid request", labels)

    if transformed:
        output = {
            "available": True,
            "engine": transformed["engine"],
            "tokenCount": len(tokens),
            "tokens": transformed["tokens"],
            "labels": transformed["labels"],
            "promptHints": prompt_hints(task, transformed["labels"], len(tokens)),
        }
    else:
        fallback_labels = keyword_labels(tokens, labels)
        output = {
            "available": False,
            "engine": "python:regex-tokenizer",
            "warning": warning,
            "tokenCount": len(tokens),
            "tokens": tokens[:80],
            "labels": fallback_labels,
            "promptHints": prompt_hints(task, fallback_labels, len(tokens)),
        }

    print(json.dumps(output))


if __name__ == "__main__":
    main()
