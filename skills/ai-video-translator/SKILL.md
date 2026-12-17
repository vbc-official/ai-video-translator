---
name: ai-video-translator
description: Localize video scripts with syllable-matched dubbing timing, cultural adaptation, and lip-sync fit. Dịch thuật và bản địa hóa kịch bản video khớp thời lượng lồng tiếng và ngữ cảnh văn hóa.
metadata:
  title: "AI Video Translator"
  group: "Global Bilingual"
  target_users: "Creators, Localization Teams / Nhà sáng tạo, Đội bản địa hóa"
  menu_categories:
    - "Video & Audio"
    - "Writing"
  version: "1.0.0"
---

# AI Video Translator

Localize video scripts between English and Vietnamese (and other target languages) for AI dubbing and voiceover, enforcing timecode-locked syllable budgets, isochrony, cultural idiom adaptation, and lip-sync fit.
Bản địa hóa kịch bản video giữa tiếng Anh và tiếng Việt (hoặc các ngôn ngữ khác) cho lồng tiếng AI, đảm bảo khớp khung thời gian, cân bằng số lượng âm tiết, chuyển ngữ thành ngữ tự nhiên và phù hợp khẩu hình.

Language Rule / Quy tắc ngôn ngữ: Respond in the user's language (English or Vietnamese) or bilingually when requested.

## Khi nào kích hoạt (When to Use)

- Translating YouTube videos, courses, ads, or product explainers for AI dubbing (HeyGen Video Translate, ElevenLabs Dubbing, Rask AI).
- Adapting scripts where literal translation runs 20-40% longer than the original audio slot.
- Localizing humor, idioms, units, and cultural references between English and Vietnamese audiences.
- Reviewing machine-translated dubbing drafts that sound stiff, robotic, or out of sync with on-screen pacing.
- Preparing bilingual voice-cast direction so synthetic dubbing matches the original speaker's energy and pauses.
- Khi cần dịch kịch bản video để lồng tiếng AI sao cho không bị tràn thời lượng hoặc nói quá nhanh.
- Khi chuyển ngữ các câu chơi chữ, thành ngữ Anh-Việt để giữ đúng cảm xúc và ngữ cảnh văn hóa.
- Khi cần đối chiếu kịch bản gốc và bản dịch theo từng mốc thời gian trước khi đưa vào công cụ lồng tiếng.

## Thông tin đầu vào & Khai thác ngữ cảnh (Inputs & Smart Defaults)

Gather or infer these parameters before translating:
- **Source Script / Kịch bản gốc**: Preferably with timecodes (`00:00:00 - 00:00:05`) or sentence-by-sentence segments.
- **Language Pair & Direction / Cặp ngôn ngữ**: `EN -> VI` or `VI -> EN` (or specified target language).
- **Dubbing Mode / Hình thức lồng tiếng**:
  - `Lip-Sync Dubbing` (Strictest: must match pause beats and mouth-open timing within `+/-10%` duration).
  - `Voiceover / UN-Style` (Moderate: `+/-15%` duration tolerance, prioritizes clarity over strict mouth closure).
- **Target Audience & Register / Đối tượng & Giọng điệu**:
  - Casual YouTube/TikTok (`bạn/mình` or `anh/em`), B2B corporate (`quý vị/chúng tôi`), educational (`các bạn/mình`), or Gen-Z social.
- **Terminology & Brand Policy / Quy tắc thuật ngữ**:
  - Which product names, UI labels, or technical acronyms (`API`, `Dashboard`, `AI`) must remain in English vs be localized.
- **Target Dubbing Tool / Công cụ lồng tiếng**: HeyGen Video Translate, ElevenLabs Dubbing, Rask AI, or human studio dubbing.

Default to `Lip-Sync Dubbing` with natural conversational register if unspecified.

## Quy trình thực hiện chuẩn (Step-by-Step Workflow)

1. **Timecode & Syllable Budget Analysis (Phân tích thời lượng & Ngân sách âm tiết)**:
   - Measure each source segment's duration and spoken syllable/word count.
   - Apply cross-language expansion/compression rules: English to Vietnamese often requires tighter phrasing to avoid rapid-fire TTS; Vietnamese to English needs concise active verbs to fit short clips.
   - Target `<= 10%` duration variance per segment (isochrony) for lip-sync, or `<= 15%` for voiceover.
   - Flag any segment where source speech is unusually fast (`> 170 WPM`) so redundant adjectives can be trimmed early.

2. **Cultural & Idiom Localization (Bản địa hóa văn hóa & Thành ngữ)**:
   - Replace literal translations of idioms with natural target-language equivalents (e.g., `"hit the ground running"` -> `"bắt tay vào làm ngay từ đầu"`, not `"chạm đất và chạy"`).
   - Adapt humor, metaphors, currencies, and measurement units when localization improves audience comprehension without distorting facts.
   - Lock consistent pronouns (`bạn/mình`, `anh/chị`, `quý vị/chúng tôi`) across the entire script.
   - Preserve on-screen UI references (e.g., button labels `"Export"`, `"Settings"`) in the exact language shown in the video frame.

3. **Lip-Sync & Pause Beat Alignment (Khớp nhịp ngắt & Khẩu hình)**:
   - Preserve major pauses (`[pause]`) where the on-screen speaker stops talking, breathes, or gestures.
   - Where visual mouth movements are prominent (close-ups), align opening and closing emphasis words to the same beat in the segment.
   - Avoid trailing modifiers at the end of a segment if the speaker's mouth is already closed on screen.
   - Prefer open-vowel or natural-ending phrases when the speaker finishes with a sustained visual beat.

4. **Voice-Cast & Emotion Direction (Chỉ dẫn giọng lồng tiếng)**:
   - Tag each segment with tone/energy notes (`[Energetic]`, `[Calm, empathetic]`, `[Slight smile]`, `[Urgent]`) so the AI dubbing voice preserves the original speaker's intent.
   - Note where voice cloning or target-language narrator speed should stay at `0.95x-1.05x` to sound natural.
   - Flag any rapid-fire segments where a slightly warmer or steadier delivery prevents synthetic voice clipping.

5. **Dual-Column Verification (Đối chiếu song ngữ)**:
   - Present source text, localized dubbing script, syllable/duration check, and adaptation notes side-by-side for fast editor approval.
   - Highlight any segments where meaning was condensed to fit tight lip-sync constraints.
   - Confirm that speaker turns and timecodes match the original source file 1-to-1.

## Cấu trúc đầu ra (Output Deliverable Blueprint)

Structure the localized deliverable as follows:
1. **Localization Brief (Thông số bản địa hóa)**:
   - Language direction (`EN -> VI` or `VI -> EN`), dubbing mode (`Lip-Sync` or `Voiceover`), register/pronoun rules (`bạn/mình`, `chúng tôi`, etc.), and pacing tolerance.
2. **Dual-Column Dubbing Script (Kịch bản lồng tiếng song ngữ)**:
   - Table or blocks with: `Timecode` | `Source Text` | `Localized Dubbing Script` | `Timing / Tone Note`.
   - Include syllable/word counts on tight segments to verify isochrony.
3. **Cultural & Terminology Decisions (Giải thích bản địa hóa thuật ngữ)**:
   - Key idioms localized, brand/UI terms kept in English, and timing trims made.
4. **Reference Examples**: Follow the dual-column templates in [references/templates.md](./references/templates.md).

## Tiêu chuẩn chất lượng & Kiểm chứng (Validation Checklist)

- [ ] Every translated segment fits within +/-10% (lip-sync) or +/-15% (voiceover) of its source timecode budget.
- [ ] Idioms, humor, and pronouns (`bạn/mình`, `anh/chị`, `you/we`) sound native rather than word-for-word translated.
- [ ] Pause beats align with the original speaker's natural breaks and on-screen transitions.
- [ ] Tone/emotion tags are attached to guide AI dubbing voice synthesis.
- [ ] Product names and untranslated technical terms are handled consistently with phonetic notes where needed.
- [ ] On-screen UI labels and visual callouts referenced in speech match the localized or original screen text.
- [ ] Tight close-up segments avoid trailing modifiers after the speaker closes their mouth.
- [ ] Dual-column output is ready for direct review by editors or voice directors.
- [ ] Format matches [references/templates.md](./references/templates.md) and uses only ASCII hyphens (`-`).
