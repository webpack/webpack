## tokenizes: tokens

```
enter:thematic-break[0,4] exit:thematic-break[0,4] enter:setext-heading[4,21] enter:chunk-text[4,16] enter:data[4,16] exit:data[4,16] exit:chunk-text[4,16] enter:setext-heading-line[17,21] exit:setext-heading-line[17,21] exit:setext-heading[4,21] enter:line-ending-blank[21,22] exit:line-ending-blank[21,22] enter:paragraph[22,30] enter:chunk-text[22,29] enter:data[22,29] exit:data[22,29] exit:chunk-text[22,29] exit:paragraph[22,30] end=30
```

## parses: tree

```
Root[0,30]
  children[0]: ThematicBreak[0,4]
  children[1]: Heading[4,21] value=2 setext
    children: Text[4,16] value="hello: world"
  children[2]: Paragraph[22,30]
    children: Text[22,29] value="Content"
```

## prints {"mode":"beautify"}: code

```
***

hello: world
---

Content
```

## prints {"mode":"beautify","dialect":"gfm","frontmatter":true}: code

```
---
hello: world
---

Content
```

## prints {"mode":"minify","dialect":"gfm","frontmatter":true}: code

```
---
hello: world
---

Content
```

## prints {"mode":"copy"}: code

```
---
hello: world
---

Content

```
