## tokenizes: tokens

```
enter:thematic-break[0,4] exit:thematic-break[0,4] enter:setext-heading[4,18] enter:chunk-text[4,13] enter:data[4,13] exit:data[4,13] exit:chunk-text[4,13] enter:setext-heading-line[14,18] exit:setext-heading-line[14,18] exit:setext-heading[4,18] enter:line-ending-blank[18,19] exit:line-ending-blank[18,19] enter:atx-heading[19,27] enter:atx-heading-sequence[19,20] exit:atx-heading-sequence[19,20] enter:atx-heading-text[21,26] enter:chunk-text[21,26] enter:data[21,26] exit:data[21,26] exit:chunk-text[21,26] exit:atx-heading-text[21,26] exit:atx-heading[19,27] end=27
```

## parses: tree

```
Root[0,27]
  children[0]: ThematicBreak[0,4]
  children[1]: Heading[4,18] value=2 setext
    children: Text[4,13] value="title: hi"
  children[2]: Heading[19,27] value=1
    children: Text[21,26] value="After"
```

## prints {"mode":"beautify"}: code

```
***

title: hi
---

# After
```

## prints {"mode":"minify","frontmatter":true}: code

```
---
title: hi
---

# After
```

## prints {"mode":"beautify","frontmatter":true,"visit":{"types":["Frontmatter"],"exit":false,"at":[{"type":"Frontmatter","do":"setValue","args":[""]}]}}: code

```
---
---

# After
```

## prints {"mode":"beautify","frontmatter":true,"visit":{"types":["Frontmatter"],"exit":false,"at":[{"type":"Frontmatter","do":"setValue","args":[""]}]}}: visits

```
Frontmatter[0,18] !setValue
```

## prints {"mode":"minify","frontmatter":true,"visit":{"types":["Frontmatter"],"exit":false,"at":[{"type":"Frontmatter","do":"setValue","args":[""]}]}}: code

```
---
---

# After
```

## prints {"mode":"minify","frontmatter":true,"visit":{"types":["Frontmatter"],"exit":false,"at":[{"type":"Frontmatter","do":"setValue","args":[""]}]}}: visits

```
Frontmatter[0,18] !setValue
```

## prints {"mode":"copy"}: code

```
---
title: hi
---

# After

```

## parses {"entry":"parseMarkdown","options":{"frontmatter":true}}: tree

```
Root[0,27]
  children[0]: Frontmatter[0,18] name="yaml" value="title: hi"
  children[1]: Heading[19,27] value=1
    children: Text[21,26] value="After"
```

## parses {"entry":"parseMarkdown","options":{"frontmatter":["yaml","toml","yaml"]}}: tree

```
Root[0,27]
  children[0]: Frontmatter[0,18] name="yaml" value="title: hi"
  children[1]: Heading[19,27] value=1
    children: Text[21,26] value="After"
```
