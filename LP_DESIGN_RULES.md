# みりあむLP制作ルール（作業版）

## 1. 最優先ルール

この最優先ルールは、商品情報、コピー、世界観、デザイン指示、既存ルールより先に適用する。

このLPの主な対象は40〜60代女性である。デザイン上の美しさだけでなく、情報が一瞬で目と脳に届くことを必須条件とする。

### 必須品質基準

- スマホファーストで設計する。
- PC版を縮小してスマホ版に流用せず、必要に応じてスマホ専用レイアウトを作る。
- iPhone Safari相当の表示でLP全体を確認する。
- 幅390pxでLP全体を確認する。
- 幅428pxでLP全体を確認する。
- 必要に応じて320pxなどの狭い画面でも確認する。
- iPhoneの文字サイズを大きくした状態でも、崩れや横方向のはみ出しがないことを確認する。
- 一文字だけ、または句読点だけが次の行へ落ちる改行を禁止する。
- `す。`、`る。`、`ん。`、`と`、`へ。`など、意味を失う短い行を残さない。
- 固有語、重要語、複合語を途中で分断しない。
- 日本語は単語単位ではなく、意味のまとまりで自然に改行する。
- 横書きの文章を、一文字ずつ落として縦書きのように見せない。
- 文字に付く下線は文字位置に追従させ、ズレを発生させない。
- 下線の実装に絶対位置指定を使わない。`text-decoration`または文字に追従する背景を使用する。
- スマホ版の本文コンテナ幅と左右余白を全セクションで統一する。
- 意図的な全幅画像を除き、セクションごとに本文の開始位置や終了位置を変えない。
- 固定CTAが本文、フォーム、ボタン、重要情報に重ならないよう、十分な下部余白を設ける。
- CTAの文字は鮮明で大きく、一瞬で意味が分かり、スマホで二行にならないようにする。
- 極小フォント、薄すぎる文字、読ませたい情報を小さく扱うことを禁止する。

### 完了および共有条件

- 修正後は、少なくとも390pxと428pxのスマホ幅でLP全体を確認する。
- 一文字改行、短すぎる行、単語途中の分断、下線ズレ、横方向のはみ出し、本文幅の不統一、CTAの重なりを全ページで確認する。
- 文字を大きくした状態でも同じ項目を確認する。
- 問題が一箇所でも残っている場合は、修正完了としない。
- 実際の公開URLへ反映されたことを確認するまで、完了と伝えない。
- 未確認状態での共有を禁止する。
- 確認用URLや本番URLを案内する前に、対象の最新版が公開されていることを確認する。

## 2. 既存のみりあむLP制作ルール

# LP Design Rules

## Readability Is The Priority

- Judge mobile text by whether it is understood instantly, not merely readable.
- Test at approximately 50 cm viewing distance.
- Do not use tiny text as decoration or to hide supporting information.
- Information used to decide whether to apply must be visually prominent.

## Minimum Mobile Type Sizes

- Body and supporting copy: 19px minimum.
- Labels, captions, dates, times, price, venue, and CTA supporting text: 18px minimum.
- CTA text: 22px minimum.
- Section headings: 30px minimum.
- Copyright: 16px minimum.

## Typography

- Important keywords receive the strongest size, weight, or color.
- Do not give connective words more visual weight than key nouns.
- Prevent one-character line endings and punctuation at the start of a line.
- Deliberately compose mobile line breaks around meaning.
- Never use `word-break: break-all` or `overflow-wrap: anywhere` for Japanese copy.
- Never split important compound words such as `プレスリリース` or `取材される側`.
- Use dedicated mobile line composition for major headings instead of shrinking desktop layouts.
- Audit the full LP at 390px and 320px widths before completion.
- At 320px, reduce heading size modestly and widen usable content before allowing unnatural word breaks.
- Short labels such as `Q.` and `実例` may stand alone; ordinary sentences may not create one-to-three-character orphan lines.
- Fixed mobile CTAs require body clearance greater than the CTA height.
- Use one shared mobile content gutter across every section; do not add section-specific horizontal offsets or negative margins.
- At approximately 390px wide, all section body containers must begin and end on the same vertical guides unless an image is intentionally full bleed.
- Do not leave a one-character final line such as `ん。` or `と`; revise the semantic line break, container width, or type size.
- Underlines that belong to words must follow the text with `text-decoration` or a text-bound background. Never position them absolutely.
- Mobile headings must wrap by meaning and remain comfortably inside the shared content width.
- Verify a large-text condition in addition to the normal 390px and 320px audits.

## LP Ending

- Do not finish an LP with low-energy supplemental content.
- Place FAQ and reassurance before the final conversion sequence.
- Finish the main page flow with a strong CTA and application action.
