## tokenizes: tokens

```
enter:thematic-break[0,4] exit:thematic-break[0,4] enter:setext-heading[4,18] enter:chunk-text[4,13] enter:data[4,13] exit:data[4,13] exit:chunk-text[4,13] enter:setext-heading-line[14,18] exit:setext-heading-line[14,18] exit:setext-heading[4,18] enter:line-ending-blank[18,19] exit:line-ending-blank[18,19] enter:atx-heading[19,33] enter:atx-heading-sequence[19,20] exit:atx-heading-sequence[19,20] enter:atx-heading-text[21,32] enter:chunk-text[21,32] enter:data[21,32] exit:data[21,32] exit:chunk-text[21,32] exit:atx-heading-text[21,32] exit:atx-heading[19,33] enter:line-ending-blank[33,34] exit:line-ending-blank[33,34] enter:paragraph[34,86] enter:chunk-text[34,85] enter:data[34,85] exit:data[34,85] exit:chunk-text[34,85] exit:paragraph[34,86] end=86
```

## parses: tree

```
Root[0,86]
  children[0]: ThematicBreak[0,4]
  children[1]: Heading[4,18] value=2 setext
    children: Text[4,13] value="something"
  children[2]: Heading[19,33] value=1
    children: Text[21,32] value="hello world"
  children[3]: Paragraph[34,86]
    children: Text[34,85] value="some content some content some content some content"
```

## prints {"mode":"beautify"}: code

```
***

something
---

# hello world

some content some content some content some content
```

## prints {"mode":"beautify","dialect":"gfm","frontmatter":true}: code

```
---
something
---

# hello world

some content some content some content some content
```

## prints {"mode":"minify","dialect":"gfm","frontmatter":true}: code

```
---
something
---

# hello world

some content some content some content some content
```

## prints {"mode":"copy"}: code

```
---
something
---

# hello world

some content some content some content some content

```
