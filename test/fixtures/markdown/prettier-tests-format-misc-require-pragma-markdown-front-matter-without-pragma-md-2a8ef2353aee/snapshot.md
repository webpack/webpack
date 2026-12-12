## tokenizes: tokens

```
enter:thematic-break[0,4] exit:thematic-break[0,4] enter:setext-heading[4,18] enter:chunk-text[4,13] enter:data[4,13] exit:data[4,13] exit:chunk-text[4,13] enter:setext-heading-line[14,18] exit:setext-heading-line[14,18] exit:setext-heading[4,18] enter:line-ending-blank[18,19] exit:line-ending-blank[18,19] enter:paragraph[19,58] enter:chunk-text[19,57] enter:data[19,57] exit:data[19,57] exit:chunk-text[19,57] exit:paragraph[19,58] end=58
```

## parses: tree

```
Root[0,58]
  children[0]: ThematicBreak[0,4]
  children[1]: Heading[4,18] value=2 setext
    children: Text[4,13] value="something"
  children[2]: Paragraph[19,58]
    children: Text[19,57] value="I     should      stay      as-is   !!"
```

## prints {"mode":"beautify"}: code

```
***

something
---

I     should      stay      as-is   !!
```

## prints {"mode":"beautify","dialect":"gfm","frontmatter":true}: code

```
---
something
---

I     should      stay      as-is   !!
```

## prints {"mode":"minify","dialect":"gfm","frontmatter":true}: code

```
---
something
---

I     should      stay      as-is   !!
```

## prints {"mode":"copy"}: code

```
---
something
---

I     should      stay      as-is   !!

```
