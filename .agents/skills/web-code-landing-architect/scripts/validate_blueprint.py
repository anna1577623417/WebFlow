#!/usr/bin/env python3
"""Validate the structural contract of a Web Code Landing blueprint batch."""

from __future__ import annotations

import argparse
import re
import sys
from pathlib import Path


REQUIRED_LANDING_SECTIONS = (
    "覆盖需求",
    "完成后可观察结果",
    "本 Landing 不做什么",
    "前置条件与探针",
    "所有权变化",
    "文件与符号施工清单",
    "接口、数据与配置契约",
    "Foundation 与 Power-On",
    "兼容与迁移",
    "自动验证",
    "诊断与可观测性",
    "手工验收",
    "性能与可访问性",
    "回滚",
    "完成门禁",
    "下一 Landing 契约",
)


def frontmatter_value(text: str, key: str) -> str | None:
    match = re.search(rf"(?m)^{re.escape(key)}:\s*[\"']?([^\n\"']+)", text)
    return match.group(1).strip() if match else None


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("directory", type=Path)
    parser.add_argument("--generation", required=True)
    args = parser.parse_args()

    if not args.directory.is_dir():
        print(f"ERROR: blueprint directory does not exist: {args.directory}")
        return 2

    files = sorted(args.directory.glob(f"{args.generation.split('.')[0]}.*_*.md"))
    if not files:
        print(f"ERROR: no Markdown files found for generation {args.generation}")
        return 2

    errors: list[str] = []
    warnings: list[str] = []
    ids: dict[str, Path] = {}
    master_count = 0
    landing_count = 0
    ledger_count = 0

    for path in files:
        text = path.read_text(encoding="utf-8")
        document_type = frontmatter_value(text, "document_type")
        generation = frontmatter_value(text, "generation")
        document_id = frontmatter_value(text, "document_id")

        if generation != args.generation:
            errors.append(f"{path.name}: generation is {generation!r}, expected {args.generation!r}")
        if not document_id:
            errors.append(f"{path.name}: missing document_id")
        elif document_id in ids:
            errors.append(f"{path.name}: duplicate document_id {document_id} also used by {ids[document_id].name}")
        else:
            ids[document_id] = path

        if document_type == "code-landing-master":
            master_count += 1
            for heading in ("当前状态事实", "目标状态与非目标", "Landing 依赖图", "Landing 索引", "全局完成门禁"):
                if heading not in text:
                    errors.append(f"{path.name}: missing master section containing '{heading}'")
        elif document_type == "landing-blueprint":
            landing_count += 1
            if not frontmatter_value(text, "landing_id"):
                errors.append(f"{path.name}: missing landing_id")
            for heading in REQUIRED_LANDING_SECTIONS:
                if heading not in text:
                    errors.append(f"{path.name}: missing Landing section containing '{heading}'")
        elif document_type == "landing-coverage-ledger":
            ledger_count += 1
            for heading in ("需求覆盖账本", "遗漏审计", "最终验收"):
                if heading not in text:
                    errors.append(f"{path.name}: missing ledger section containing '{heading}'")
        else:
            warnings.append(f"{path.name}: unrecognized document_type {document_type!r}")

    if master_count != 1:
        errors.append(f"expected exactly one master blueprint, found {master_count}")
    if landing_count < 2:
        errors.append(f"expected at least two Landing documents, found {landing_count}")
    if ledger_count != 1:
        errors.append(f"expected exactly one coverage ledger, found {ledger_count}")

    for warning in warnings:
        print(f"WARNING: {warning}")
    for error in errors:
        print(f"ERROR: {error}")

    if errors:
        print(f"FAILED: {len(errors)} error(s), {len(warnings)} warning(s)")
        return 1
    print(f"OK: {len(files)} files, {landing_count} Landings, one master, one ledger")
    return 0


if __name__ == "__main__":
    sys.exit(main())
