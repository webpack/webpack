## tokenizes: tokens

```
enter:thematic-break[0,4] exit:thematic-break[0,4] enter:setext-heading[4,29] enter:chunk-text[4,24] enter:data[4,24] exit:data[4,24] exit:chunk-text[4,24] enter:setext-heading-line[25,29] exit:setext-heading-line[25,29] exit:setext-heading[4,29] enter:line-ending-blank[29,30] exit:line-ending-blank[29,30] enter:atx-heading[30,47] enter:atx-heading-sequence[30,32] exit:atx-heading-sequence[30,32] enter:atx-heading-text[33,46] enter:chunk-text[33,46] enter:data[33,46] exit:data[33,46] exit:chunk-text[33,46] exit:atx-heading-text[33,46] exit:atx-heading[30,47] end=47
```

## parses: tree

```
Root[0,47]
  children[0]: ThematicBreak[0,4]
  children[1]: Heading[4,29] value=2 setext
    children: Text[4,24] value="title: \"ABC 漢字 🇯🇵\""
  children[2]: Heading[30,47] value=2
    children: Text[33,46] value="Retrospective"
```

## prints {"mode":"beautify"}: code

```
***

title: "ABC 漢字 🇯🇵"
---

## Retrospective
```

## prints {"mode":"beautify","dialect":"gfm","frontmatter":true}: code

```
---
title: "ABC 漢字 🇯🇵"
---

## Retrospective
```

## prints {"mode":"minify","dialect":"gfm","frontmatter":true}: code

```
---
title: "ABC 漢字 🇯🇵"
---

## Retrospective
```

## prints {"mode":"copy"}: code

```
---
title: "ABC 漢字 🇯🇵"
---

## Retrospective

```
