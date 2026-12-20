## tokenizes: tokens

```
enter:thematic-break[0,4] exit:thematic-break[0,4] enter:setext-heading[4,18] enter:chunk-text[4,13] enter:data[4,13] exit:data[4,13] exit:chunk-text[4,13] enter:setext-heading-line[14,18] exit:setext-heading-line[14,18] exit:setext-heading[4,18] enter:line-ending-blank[18,19] exit:line-ending-blank[18,19] enter:html-flow[19,40] exit:html-flow[19,40] enter:line-ending-blank[40,41] exit:line-ending-blank[40,41] enter:paragraph[41,75] enter:chunk-text[41,74] enter:data[41,74] exit:data[41,74] exit:chunk-text[41,74] exit:paragraph[41,75] enter:line-ending-blank[75,76] exit:line-ending-blank[75,76] end=76
```

## parses: tree

```
Root[0,76]
  children[0]: ThematicBreak[0,4]
  children[1]: Heading[4,18] value=2 setext
    children: Text[4,13] value="something"
  children[2]: Html[19,40] value="<!-- @noprettier -->\n"
  children[3]: Paragraph[41,75]
    children: Text[41,74] value="I     won't       format       !!"
```

## prints {"mode":"beautify"}: code

```
***

something
---

<!-- @noprettier -->

I     won't       format       !!

```

## prints {"mode":"beautify","dialect":"gfm","frontmatter":true}: code

```
---
something
---

<!-- @noprettier -->

I     won't       format       !!

```

## prints {"mode":"minify","dialect":"gfm","frontmatter":true}: code

```
---
something
---

<!-- @noprettier -->

I     won't       format       !!

```

## prints {"mode":"copy"}: code

```
---
something
---

<!-- @noprettier -->

I     won't       format       !!


```
