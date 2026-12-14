## tokenizes: tokens

```
enter:thematic-break[0,4] exit:thematic-break[0,4] enter:thematic-break[4,8] exit:thematic-break[4,8] enter:line-ending-blank[8,9] exit:line-ending-blank[8,9] enter:html-flow[9,28] exit:html-flow[9,28] enter:line-ending-blank[28,29] exit:line-ending-blank[28,29] enter:paragraph[29,74] enter:chunk-text[29,73] enter:data[29,73] exit:data[29,73] exit:chunk-text[29,73] exit:paragraph[29,74] end=74
```

## parses: tree

```
Root[0,74]
  children[0]: ThematicBreak[0,4]
  children[1]: ThematicBreak[4,8]
  children[2]: Html[9,28] value="<!-- @prettier -->\n"
  children[3]: Paragraph[29,74]
    children: Text[29,73] value="I     should      be      formatted       !!"
```

## prints {"mode":"beautify"}: code

```
***

***

<!-- @prettier -->

I     should      be      formatted       !!

```

## prints {"mode":"beautify","dialect":"gfm","frontmatter":true}: code

```
---
---

<!-- @prettier -->

I     should      be      formatted       !!

```

## prints {"mode":"minify","dialect":"gfm","frontmatter":true}: code

```
---
---

<!-- @prettier -->

I     should      be      formatted       !!

```

## prints {"mode":"copy"}: code

```
---
---

<!-- @prettier -->

I     should      be      formatted       !!

```
