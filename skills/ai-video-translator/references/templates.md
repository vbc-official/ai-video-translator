# AI Video Translator - Bilingual Reference Templates

## 1. English to Vietnamese Example (Lip-Sync Dubbing)

### Localization Brief
- **Direction**: `EN -> VI`
- **Dubbing Mode**: Lip-Sync Dubbing (`+/-10%` duration tolerance)
- **Register & Pronouns**: Friendly creator tone (`mình` / `bạn`)
- **Terminology Policy**: Keep `template` translated as `mẫu`; keep brand/UI terms if shown on screen

### Dual-Column Dubbing Script
| Timecode | Source Text (EN) | Localized Dubbing Script (VI) | Timing & Tone Note |
| :--- | :--- | :--- | :--- |
| 00:00 - 00:04 | "Stop wasting hours on messy spreadsheets." (10 syllables) | "Đừng tốn hàng giờ với bảng tính rối rắm nữa." (10 âm tiết) | `[Urgent, punchy]` Exact syllable match for close-up. |
| 00:04 - 00:09 | "Here is the shortcut our team uses every single morning." (15 syllables) | "Đây là mẹo nhỏ đội mình dùng vào mỗi sáng." (10 âm tiết) | `[Warm, conversational]` Compressed slightly so VI delivery stays relaxed. |
| 00:09 - 00:14 | "We hit the ground running with one automated template." (13 syllables) | "Mọi thứ chạy ngay lập tức chỉ với một mẫu tự động." (12 âm tiết) | `[Confident]` Localized idiom "hit the ground running" -> "chạy ngay lập tức". |

### Adaptation Notes (EN -> VI)
- Replaced literal `"rơi xuống đất và chạy"` with `"chạy ngay lập tức"` to preserve energy and fit the 5-second slot.

---

## 2. Vietnamese to English Example (Voiceover Localization)

### Thông số bản địa hóa
- **Chiều dịch**: `VI -> EN`
- **Hình thức**: Voiceover (`+/-15%` duration tolerance)
- **Giọng điệu**: Chuyên nghiệp, ngắn gọn, phù hợp khán giả quốc tế
- **Quy tắc đại từ**: Chuyển `"anh chị"` sang `"you/your"` tự nhiên trong tiếng Anh

### Kịch bản lồng tiếng song ngữ
| Thời gian | Kịch bản gốc (VI) | Bản dịch lồng tiếng (EN) | Ghi chú nhịp & Cảm xúc |
| :--- | :--- | :--- | :--- |
| 00:00 - 00:05 | "Chào mừng anh chị đến với buổi hướng dẫn thiết lập cửa hàng trực tuyến." (16 âm tiết) | "Welcome to our quick guide on launching your online store." (13 syllables) | `[Welcoming]` Replaced formal "anh chị" with direct "your" for natural EN flow. |
| 00:05 - 00:10 | "Chỉ với ba bước đơn giản, gian hàng của bạn sẽ sẵn sàng đón khách ngay." (16 âm tiết) | "In just three simple steps, your shop is ready for customers." (14 syllables) | `[Upbeat]` Matches pause after "steps" / "đơn giản". |
| 00:10 - 00:15 | "Nào, chúng ta cùng bắt tay vào bước đầu tiên nhé." (11 âm tiết) | "Let's jump right into step one." (7 syllables) | `[Energetic]` Short, crisp transition matching on-screen click. |

---

## 3. Cultural & Idiom Adaptation Rules (Nguyên tắc chuyển ngữ)

- **Avoid literal idiom translation**:
  - EN `"piece of cake"` -> VI `"dễ như trở bàn tay"` (never `"một miếng bánh"`).
  - EN `"ballpark figure"` -> VI `"con số ước lượng"` (never `"con số sân bóng"`).
  - VI `"nước đến chân mới nhảy"` -> EN `"wait until the last minute"` (never `"jump when water reaches feet"`).
  - VI `"tiền nào của nấy"` -> EN `"you get what you pay for"` (natural English proverb).
- **Pronoun consistency**:
  - Lock one pronoun pair per speaker (`bạn/mình`, `quý vị/chúng tôi`, or `các bạn/chúng mình`) across the entire video.
- **Technical terms**:
  - Keep universally recognized terms (`API`, `Dashboard`, `AI`, `KPI`) in English if the target audience expects them, and add phonetic notes if needed for TTS.
- **Isochrony & Lip-Sync Check**:
  - Always verify that the translated line can be spoken comfortably at `1.0x` speed within the original timecode window (`+/-10%` for lip-sync, `+/-15%` for voiceover).
  - Match major `[pause]` beats to on-screen breath or slide transitions so the dubbed audio never talks over a silent cut.
  - When a segment runs over budget, trim filler modifiers (`really`, `actually`, `thực sự`, `rất là`) before cutting core nouns or verbs.
- **Voice-Cast Tone Tag Reference**:
  - `[Urgent, punchy]` - Hook lines and problem statements (00:00 - 00:05).
  - `[Warm, conversational]` - Walkthroughs, stories, and creator tips.
  - `[Confident, steady]` - Product claims, metrics, and final calls to action.
  - `[Calm, empathetic]` - Support explanations, tutorials for beginners, and troubleshooting steps.
- **Cross-Language Expansion Notes**:
  - `EN -> VI`: Vietnamese often uses more words for abstract nouns; favor active verbs and drop filler pronouns when tight.
  - `VI -> EN`: Keep English phrasing direct and idiomatic to avoid overrunning short Vietnamese reaction beats.
