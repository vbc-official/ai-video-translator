# AI Video Translator

> **EN:** Localize video scripts with syllable-matched dubbing timing, cultural adaptation, and lip-sync fit | **VI:** Dịch thuật và bản địa hóa kịch bản video khớp thời lượng lồng tiếng và ngữ cảnh văn hóa
> **Target Users / Đối tượng:** Creators, Localization Teams / Nhà sáng tạo, Đội bản địa hóa | **Group:** Global Bilingual | **Categories:** `Video & Audio, Writing`

Localize video scripts with syllable-matched dubbing timing, cultural adaptation, and lip-sync fit. Dịch thuật và bản địa hóa kịch bản video khớp thời lượng lồng tiếng và ngữ cảnh văn hóa.

---

## When to Use / Khi nào sử dụng

- Translating YouTube videos, courses, ads, or product explainers for AI dubbing (HeyGen Video Translate, ElevenLabs Dubbing, Rask AI).
- Adapting scripts where literal translation runs 20-40% longer than the original audio slot.
- Localizing humor, idioms, units, and cultural references between English and Vietnamese audiences.
- Reviewing machine-translated dubbing drafts that sound stiff, robotic, or out of sync with on-screen pacing.
- Preparing bilingual voice-cast direction so synthetic dubbing matches the original speaker's energy and pauses.

## Workflow / Quy trình thực hiện

1. **Timecode & Syllable Budget Analysis (Phân tích thời lượng & Ngân sách âm tiết)**:
2. **Cultural & Idiom Localization (Bản địa hóa văn hóa & Thành ngữ)**:
3. **Lip-Sync & Pause Beat Alignment (Khớp nhịp ngắt & Khẩu hình)**:
4. **Voice-Cast & Emotion Direction (Chỉ dẫn giọng lồng tiếng)**:
5. **Dual-Column Verification (Đối chiếu song ngữ)**:

## Inside This Skill / Tài liệu bên trong

- [skills/ai-video-translator/SKILL.md](./skills/ai-video-translator/SKILL.md) - Operating manual, Smart Defaults, output blueprint, and validation checklist.
- [skills/ai-video-translator/references/templates.md](./skills/ai-video-translator/references/templates.md) - Copy-ready English & Vietnamese templates and worked examples.

---

## Installation / Cài đặt

```bash
git clone https://github.com/vbc-official/ai-video-translator.git
```

### Antigravity (Plugin)
Copy `ai-video-translator/` into your plugins directory / Chép thư mục `ai-video-translator/` vào:
- **Windows:** `%USERPROFILE%\.gemini\config\plugins\ai-video-translator\`
- **macOS / Linux:** `~/.gemini/config/plugins/ai-video-translator/`

### Antigravity / Gemini CLI / Claude Code / Codex / Cursor (Standalone Skill)
Copy `skills/ai-video-translator/` into `~/.gemini/config/skills/`, `~/.claude/skills/`, or `.agents/skills/` in your project.

---

## Core Capabilities & Functional Overview / Chức năng Cốt lõi

1. **Structured AI Execution:** Loads the full operating manual in `skills/ai-video-translator/SKILL.md` and bilingual templates in `skills/ai-video-translator/references/templates.md`.
2. **Input Schema Validation:** Validates required context fields (`goal`, `context`, `audience`, `outputFormat`) before execution.
3. **5-Language CLI Tooling (`scripts/`):** Ships ready-to-run utilities in **Python, TypeScript, JavaScript, Shell, and PowerShell**.

### Sample Prompts / Câu lệnh mẫu
- *"Translating YouTube videos, courses, ads, or product explainers for AI dubbing (HeyGen Video Translate, ElevenLabs Dubbing, Rask AI)"*
- *"Adapting scripts where literal translation runs 20-40% longer than the original audio slot"*
- *"Localizing humor, idioms, units, and cultural references between English and Vietnamese audiences"*

## Multi-Language CLI Runners (`scripts/`)

| Language | File | Sample Commands |
| :--- | :--- | :--- |
| **Python** | `scripts/run_skill.py` | `python scripts/run_skill.py --template input.json` / `--validate input.json` |
| **TypeScript** | `scripts/skill_runner.ts` | `node scripts/skill_runner.ts --validate input.json` |
| **JavaScript** | `scripts/validate_skill.js` | `node scripts/validate_skill.js --template input.json` |
| **Shell (Bash)** | `scripts/quickstart.sh` | `bash scripts/quickstart.sh --info` |
| **PowerShell** | `scripts/Invoke-Skill.ps1` | `pwsh -File scripts/Invoke-Skill.ps1 -Mode Info` |

---

## License / Giấy phép

Released under the **[MIT License](./LICENSE)** - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
Published by [Vietnam Enterprise Community Development Co., Ltd. (VBC)](https://github.com/vbc-official).
