# Copy

How every page on axolotl.zip talks. Presto and Ondra are the reference: read their pages before writing a new one.

## Voice

- Korean body copy is 해요체: buttons, captions, errors, paragraphs. No 반말, no noun-only fragments in body text. Headlines may keep the maker's own 합니다체 (see Headlines).
- Talk to one person about their day, not about the product. The reader is the subject, the product is the tool.
- Say what changes for them, then how. Lead with the moment they stop doing something annoying.
- One idea per sentence. Most sentences fit on one line on a phone.
- English is its own copy, written for an English reader, not a translation. Short, plain, no hype words.

## Start from the maker's own words

Before writing, collect how the maker already talks about it: their Threads posts (@3xhaust_, most-liked first), the README tagline, the GitHub description, release notes. The headline is built from those sentences, close to verbatim. Don't invent a new angle and don't polish the maker's voice into marketing. If the maker already has a short name for it (oh-my-design: 「사람처럼 디자인하는 AI」), that phrase is the headline as is.

## Headlines

Every product gets a different headline *shape*. One formula stamped on several products (we did 「이제 ~안 해도 돼요」 six times) is itself the AI tell. Shapes in use, one per product, no repeats:

| Shape | Example (axolotl.zip, 2026-12) |
| --- | --- |
| Quote, then why (the maker's post) | 「"맥에서는 월페이퍼 엔진 못 쓰잖아." 이 말이 싫어서 만들었습니다.」 |
| Dialogue with the problem | 「"이거랑 똑같이 만들어." 그래도 AI는 폰트를 바꿉니다.」 |
| The maker's name for it | 「사람처럼 디자인하는 AI」 |
| A demo instead of words | tavi: `dkssudgktpdy` typed, turning into 「안녕하세요」 |
| A concrete list | 「스크린샷, 클립보드, 창 정리, 번역… 앱 하나에 다 있습니다.」 |
| One plain fact | 「저장하면 커밋이 하나 생깁니다.」 |

Tests for every headline:
- Swap test: put a competitor's name in. If it still works, throw it away.
- Say-it-aloud test: would the maker say this sentence to a friend? His Threads posts show how he talks.
- One real number if there is one (CPU 2.35%, 100% match), sourced.

The headline may stay in the maker's own 합니다체 when it is his sentence. Everything under it is 해요체. What the product is goes one line below, in plain words.

## Body

- Show a real moment: a key press, a field, a file, a command. "로그인 칸을 누르면 Presto가 채워요." beats "자동 완성 기능을 제공해요."
- Numbers only when they are real and sourced in the repo (benchmarks, sizes, versions). Name the source.
- Say what it does not do, plainly ("가입할 계정이 없어요. 저희가 돌리는 서버도 없어요.").

## Banned

- Definitions as headlines ("~하는 ~예요.").
- One headline formula reused across products (「이제 ~안 해도 돼요」).
- Coined jargon the reader has to decode: 바깥 눈, 흔적, 사이클, 루프, 파이프라인, 하네스. Use the everyday word or show it.
- Explaining the mechanism before the benefit.
- AI tells: "~을 경험해 보세요", "강력한", "혁신적인", "손쉽게", "단 몇 번의 클릭으로", "~의 모든 것", "더 이상 ~하지 마세요", rhetorical questions, three-adjective lists, em dashes, emoji.
- Hype or claims the repo can't back.
- Translationese: "~를 통해", "~에 대해", "~하는 것이 가능해요", passive voice where active works.

## Check before you ship

Read every Korean line out loud. If it sounds like a manual, a press release or a chatbot, rewrite it. If a friend wouldn't say it while showing you the app, cut it.
