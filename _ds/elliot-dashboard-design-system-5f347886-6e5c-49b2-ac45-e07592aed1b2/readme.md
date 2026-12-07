# Elliot Dashboard Design System

The visual language is not invented here. It is lifted from **Mantine** and specifically from the **Mantine UI** recipe library, which is the codebase this system was built from. Mantine UI is a set of 120+ prebuilt React components; its Application UI group (navbars, headers, stats, tables, user controls, application cards) is exactly the vocabulary a dashboard needs, so that group is what this system encodes.

## Sources

| Source | Used for |
| --- | --- |
| https://github.com/mantinedev/ui.mantine.dev (`master`) | Component recipes, per-component CSS modules, Outfit usage, copy voice |
| https://github.com/mantinedev/mantine (`master`, `packages/@mantine/core`) | Token values (`default-css-variables.css`), baseline + global CSS, demo avatars and backdrops |
| https://github.com/tabler/tabler-icons (`main`) | The icon set every recipe imports via `@tabler/icons-react` |
| Live site: https://ui.mantine.dev · docs: https://mantine.dev | Cross-reference |

Read those repos directly if you need a recipe this system does not carry — they are MIT licensed and far richer than any summary. `github.md` records the sync state.

Nothing else was provided: no Figma file, no slide template, no brand book, **and no logo**. The brand is therefore set in type (see Brand below), and there are no slide layouts in this project.

## Index

| Path | What it is |
| --- | --- |
| `styles.css` | The single entry point consumers link. `@import` list only. |
| `tokens/` | `palette.css`, `color-schemes.css`, `typography.css`, `spacing.css`, `shadows.css`, `semantic.css`, `fonts.css` |
| `base.css` | Reset, heading ladder, focus/press utilities (ported from `@mantine/core`) |
| `components/components.css` | Class layer the React components use |
| `components/<group>/` | 14 groups of React components — see the inventory below |
| `guidelines/` | 21 foundation specimen cards (Colors, Type, Spacing, Effects, Brand) |
| `ui_kits/dashboard/` | Click-through portfolio dashboard: login → overview → holdings → activity → settings |
| `templates/portfolio-dashboard/` | Reusable dashboard-overview template consuming projects can start from |
| `assets/icons/` | 77 Tabler outline SVGs, stroke 1.5 |
| `assets/avatars/`, `assets/images/` | Mantine demo faces and backdrop plates, for mocks |
| `vendor/` | Unmodified Mantine CSS the tokens were derived from (reference, not shipped) |
| `SKILL.md` | Agent-skill entry point |

### Components

Every component is `<Name>.jsx` plus a sibling `.d.ts` (props contract) and `.prompt.md` (what & when, usage, variants). Each directory carries a `@dsCard` gallery page.

**core/** — `Icon`, `Button`, `ActionIcon`, `Badge`, `Paper`, `TextInput`, `Select`, `Checkbox`, `Switch`, `Slider`, `Progress`, `RingProgress`, `Avatar` (+`AvatarGroup`), `Menu` (+`MenuItem`, `MenuLabel`, `MenuDivider`).

**patterns/** (dashboard compositions) — `StatCard`, `StatsRingCard`, `StatsSegments`, `ProgressCard`, `TaskCard`, `UserButton`, `Navbar`, `DataTable`.

**navigation/** — `NavbarMinimal`, `NavbarSearch`, `NavbarLinksGroup`, `DoubleNavbar`, `Header`, `HeaderTabs`, `DoubleHeader`, `TableOfContents`.

**stats/** — `StatsCard`, `StatsGroup`, `StatsRing`, `CardWithStats`, `ProgressCardColored`.

**tables/** — `TableReviews`, `TableScrollArea`, `UsersTable`, `UsersRolesTable`, `UsersStack`.

**users/** — `UserInfoIcons`, `UserInfoAction`, `UserCardImage`, `UserMenu`.

**cards/** — `ActionsGrid`, `BadgeCard`, `FeaturesCard`, `CardGradient`.

**forms/** — `FloatingLabelInput`, `PasswordStrength`, `InputWithButton`, `CheckboxCard`, `ImageCheckbox`, `SegmentedControl`, `Dropzone`.

**buttons/** — `ButtonProgress`, `SplitButton`, `ActionToggle`, `SocialButton`.

**blog/** — `ArticleCard`, `ArticleCardFooter`, `ArticleCardVertical`, `ArticleCardImage`, `ImageCard`, `Comment`.

**marketing/** — `HeroBullets`, `HeroTitle`, `HeroImageBackground`, `FeaturesGrid`, `FeaturesCards`, `FaqSimple`, `GetInTouch`.

**banners/** — `EmailBanner`, `CookiesBanner`. **errors/** — `ErrorPage`. **footers/** — `FooterSimple`, `FooterCentered`, `FooterLinks`. **auth/** — `AuthenticationTitle`. **dnd/** — `DndList`.

#### Where several recipes became one component

The source ships near-duplicate recipes that differ only in styling props. Those are folded into one component with a variant prop, so consumers get the whole family without twelve files:

| Component | Recipes it covers |
| --- | --- |
| `Header` | HeaderSimple, HeaderSearch, HeaderMenu, HeaderMegaMenu |
| `Navbar` | NavbarSimple, NavbarSimpleColored, NavbarSegmented, NavbarNested |
| `NavbarMinimal` | NavbarMinimal, NavbarMinimalColored |
| `DataTable` | TableSort, TableSelection |
| `Comment` | CommentSimple, CommentHtml (`withBorder` + `html`) |
| `ErrorPage` | NotFoundTitle, ServerError (`variant="filled"`) |
| `DndList` | DndList, DndListHandle (`withHandle`) |
| `Slider` | SliderLabel, SliderMarks, SliderHover, SliderWhite, SliderIcon, SliderInput |
| `SegmentedControl` | GradientSegmentedControl (`gradient`) |
| `ProgressCard` / `ProgressCardColored` | ProgressCard, ProgressCardColored |

#### Intentional additions

- **`Icon`** — the source imports glyphs from `@tabler/icons-react`, which does not exist in a plain browser page. `Icon` renders the copied SVGs as a `currentColor` mask so mocks keep the real set.
- **`Menu`**, **`Select`**, **`Slider`**, **`Paper`**, **`Progress`** and the other core primitives come from `@mantine/core` rather than the recipe library; the recipes assume they exist.

#### Not built yet

Recipes still to port, all in the source repo: `CurrencyInput`, `AutocompleteLoading`, `InputTooltip`, `InputValidation`, `ForgotPasswordInput`, `LanguagePicker`, `CustomSwitch`, `ButtonCopy`, `ButtonMenu`, `SwitchesCard`, `DndTable`, `TableOfContentsFloating`, `CarouselCard`, `CardsCarousel`, `ArticlesCardsGrid`, `GridAsymmetrical`, `Subgrid`, `LeadGrid`, `FeaturesImages`, `FeaturesAsymmetrical`, `FeaturesTitle`, `HeroContentLeft`, `HeroImageRight`, `HeroText`, `FaqWithBg`, `FaqWithHeader`, `FaqWithImage`, `ContactUs`, `GetInTouchSimple` variants, `ImageActionBanner`, `NotFoundImage`, `NothingFoundBackground`, `ServerOverload`, `AuthenticationImage`, `ForgotPassword`, `StatsControls`, `ImageCheckboxes` grid wrapper.

## CONTENT FUNDAMENTALS

How the source writes, and how you should write in this system.

- **Sentence case everywhere.** "Configure notifications", "Compared to previous month", "Change account". Never Title Case, never ALL CAPS in prose.
- **Uppercase is a styling decision, not a writing one.** Stat labels and badges are typed in sentence case and uppercased by CSS (`text-transform: uppercase`) at 11–12px/700.
- **Second person, implied subject.** "Choose what notifications you want to receive." The product never says "I" and rarely says "we".
- **Labels are nouns; buttons are verbs.** "Monthly goal", "Project tasks", "Revenue" versus "Login", "Register", "Change account", "Logout".
- **Numbers carry the message, words explain the comparison.** A stat is a bare number ("13,456", "$5.431 / $10.000") with a dimmed one-liner beneath it: "Compared to previous month", "34% increase compared to last month".
- **Descriptions are one clause, no terminal period.** "Direct messages you have received from other users." is the longest form you will find; most are shorter.
- **No exclamation marks, no emoji, no jokes.** The source contains zero emoji. Do not introduce them — not in copy, not as icons.
- **Empty and error states are flat statements.** "Nothing found", "Invalid email", "Password should include at least 6 characters".
- **Placeholder copy is a plausible example, not instructions.** "Search by any field", "hello@mantine.dev", "Your password".
- **Deadlines and states are two or three words in a badge.** "12 days left", "Settled", "Pending".

Vibe: quiet, factual, financial-adjacent. The interface states what is true and gets out of the way.

## VISUAL FOUNDATIONS

### Colour

- Palette is **open-color**: 14 hues × 10 steps, copied verbatim into `tokens/palette.css`. Step 6 is the canonical filled tone in light mode, step 8 in dark.
- **Primary is blue.** `--mantine-color-blue-6 #228be6` filled, `blue-7 #1c7ed6` on hover, `blue-light` (a translucent blue tint) for selected rows and active nav links, with `blue-light-color` for text on it.
- **Neutrals do the structural work**: `gray-0 #f8f9fa` hover fills and page shell, `gray-2/3` borders, `gray-6 #868e96` dimmed text and icons, `gray-7 #495057` nav link text, `gray-9 #212529` body text. Dark scheme mirrors this with the `dark-0…9` ramp on a `dark-7 #242424` body.
- **Semantics are narrow**: teal-6 up, red-6 down, yellow-6 caution. Nothing else is coloured.
- Composition bars use three **literal hexes** from the source rather than palette steps: `#47d6ab`, `#03141a`, `#4fcdf7`. Keep them for allocation charts.
- Every colour decision routes through `light-dark()` or a scheme alias, so both schemes work with no duplicated rules. Two background tones per screen, maximum: body white and `gray-0`.

### Type

- **Two families.** Outfit (variable, 100–900, Google Fonts) is the display face — stat values, card leads, uppercase labels, percentages. Running text uses Mantine's default `-apple-system` system stack. A mono stack covers version chips and tickers.
- Sizes: xs 12 / sm 14 / md 16 / lg 18 / xl 20. Headings h1 34 → h6 14, all weight 700, line-height 1.3–1.5. Body line-height 1.55.
- Weights carry meaning: 400 prose, 500 labels/nav/table headers, 600 buttons, 700 values and headings.
- Stat values are set at 24px/700/line-height 1 — tight, so the delta can sit on the same baseline.

### Space and shape

- Spacing scale: xs 10, sm 12, md 16, lg 20, xl 32. Cards are `md` padded (`xl` for the wide ring and settings cards); dashboard sections sit on a 16px grid; page gutters are 32px.
- Radii: xs 2, sm 4, **md 8 — every card**, lg 16, xl 32 (pills and the auth buttons). Avatars and badges are fully round.
- Non-grid numbers from the source are load-bearing: 25px above a stat value, 7px above its footnote, 40px above a segmented bar, 5px under a legend underline, 3px legend border. Keep them.

### Surfaces, borders, shadows

- Cards are **1px border, no shadow** — `Paper withBorder`. That is the house style; the shadow scale exists mostly for tiles floating over a coloured panel (`StatsControls`) and for menus.
- Shadow scale is layered: every level repeats the same 1px hairline then adds spread, so shadows stack visually rather than blur.
- Dividers: `gray-3` around cards and rails, `gray-2` between list rows. No inner shadows anywhere.
- No transparency or blur effects, no glass, no protection gradients. The one gradient in the source is a `-60deg` blue-4 → blue-7 panel behind white tiles (`StatsControls`) — use it sparingly, never as a page background.

### Motion and states

- Transitions are **50–100ms ease** on `background-color` and `color` only. No easing curves beyond `ease`, no spring, no bounce, no entrance animation.
- **Hover** = a fill change, never opacity: neutral controls take `gray-0`/`dark-6`; filled buttons step from blue-6 to blue-7; nav links take the blue tint when active.
- **Press** = `translateY(1px)`. Nothing scales.
- **Focus** = 2px solid blue ring at 2px offset (`.mantine-focus-auto`). Never removed.
- Reduced motion is respected via `[data-reduce-motion]`.

### Imagery

- Photography is incidental: round demo avatars and a few soft, cool-toned abstract backdrop plates (`assets/images/bg-*.png`). No grain, no duotone, no illustration style, no hand-drawn marks.
- Layout is not full-bleed. The dashboard is a fixed 300px rail plus a padded content column; the content column is a plain grid of bordered cards.

## ICONOGRAPHY

- **One set: Tabler outline.** The source imports every glyph from `@tabler/icons-react` and always passes `stroke={1.5}` — so the 77 SVGs in `assets/icons/` were copied from `tabler/tabler-icons` and rewritten to `stroke-width="1.5"` to match rendered output. 24×24 viewBox, `currentColor`, round caps and joins.
- **Sizes are conventional, not arbitrary**: 16 inline with text (deltas, field icons, menu items), 20–22 in card headers, 25 in navbar links, 32 in large stat tiles, 38 for `ThemeIcon`-style containers.
- **Colour comes from the parent.** Quiet decorative glyphs are `gray-4` (`--text-icon-quiet`), interactive ones `gray-6` (`--text-icon`), and they flip to black/white on hover — the same rule as the nav links they sit in.
- **No icon font, no sprite sheet.** In React use `@tabler/icons-react`; in static HTML use the `Icon` component (CSS mask) or `<img src="assets/icons/name.svg">` when the colour is fixed.
- **No emoji, ever.** No unicode glyphs used as icons (arrows, bullets and chevrons are all real icons). Logos of third parties (Google, Twitter) appear only inside social auth buttons in the source; none were copied here.
- Need a glyph that is not in `assets/icons/`? Take it from https://tabler.io/icons — same set, same stroke — rather than drawing one.

## Brand

There is **no logo file** in any provided source (the source site uses Mantine's own mark, which is Mantine's brand, not Elliot's). Wherever a mark would go, the product name is set in **Outfit 700, −0.4px tracking**, optionally splitting the qualifier into `gray-6` at weight 500: "Elliot **Portfolio**". Do not draw, generate, or approximate a mark — ask Elliot for one.

## Using this system

```html
<link rel="stylesheet" href="styles.css">
<script src="_ds_bundle.js"></script>
<script>window.EDS_ICON_BASE = 'assets/icons';</script>
```

```jsx
const { StatCard, Paper, Button } = window.ElliotDashboardDesignSystem_5f3478;
<StatCard title="Portfolio value" value="248,310" icon="wallet" diff={12} />
```

Dark scheme: set `data-mantine-color-scheme="dark"` on any container.

## Known gaps

- **Outfit ships from Google Fonts, not as local binaries** (`tokens/fonts.css`), matching how the source loads it. Drop `.woff2` files into `assets/fonts/` and swap in `@font-face` rules if the system needs to work offline.
- No slide layouts (no deck was provided), no marketing surfaces, no charting component — the source has no chart recipe either.
