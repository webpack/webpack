## tokenizes: tokens

```
enter:thematic-break[0,4] exit:thematic-break[0,4] enter:setext-heading[4,18] enter:chunk-text[4,13] enter:data[4,13] exit:data[4,13] exit:chunk-text[4,13] enter:setext-heading-line[14,18] exit:setext-heading-line[14,18] exit:setext-heading[4,18] enter:line-ending-blank[18,19] exit:line-ending-blank[18,19] enter:html-flow[19,38] exit:html-flow[19,38] enter:line-ending-blank[38,39] exit:line-ending-blank[38,39] enter:paragraph[39,84] enter:chunk-text[39,83] enter:data[39,83] exit:data[39,83] exit:chunk-text[39,83] exit:paragraph[39,84] end=84
```

## parses: tree

```
Root[0,84]
  children[0]: ThematicBreak[0,4]
  children[1]: Heading[4,18] value=2 setext
    children: Text[4,13] value="something"
  children[2]: Html[19,38] value="<!-- @noformat -->\n"
  children[3]: Paragraph[39,84]
    children: Text[39,83] value="I     should      be      formatted       !!"
```

## prints {"mode":"beautify"}: code

```
***

something
---

<!-- @noformat -->

I     should      be      formatted       !!

```

## prints {"mode":"beautify","dialect":"gfm","frontmatter":true}: code

```
---
something
---

<!-- @noformat -->

I     should      be      formatted       !!

```

## prints {"mode":"minify","dialect":"gfm","frontmatter":true}: code

```
---
something
---

<!-- @noformat -->

I     should      be      formatted       !!

```

## prints {"mode":"copy"}: code

```
---
something
---

<!-- @noformat -->

I     should      be      formatted       !!

```
