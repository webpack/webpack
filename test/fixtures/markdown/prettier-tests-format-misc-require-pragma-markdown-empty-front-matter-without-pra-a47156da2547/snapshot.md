## tokenizes: tokens

```
enter:thematic-break[0,4] exit:thematic-break[0,4] enter:thematic-break[4,8] exit:thematic-break[4,8] enter:line-ending-blank[8,9] exit:line-ending-blank[8,9] enter:paragraph[9,48] enter:chunk-text[9,47] enter:data[9,47] exit:data[9,47] exit:chunk-text[9,47] exit:paragraph[9,48] end=48
```

## parses: tree

```
Root[0,48]
  children[0]: ThematicBreak[0,4]
  children[1]: ThematicBreak[4,8]
  children[2]: Paragraph[9,48]
    children: Text[9,47] value="I     should      stay      as-is   !!"
```

## prints {"mode":"beautify"}: code

```
***

***

I     should      stay      as-is   !!
```

## prints {"mode":"beautify","dialect":"gfm","frontmatter":true}: code

```
---
---

I     should      stay      as-is   !!
```

## prints {"mode":"minify","dialect":"gfm","frontmatter":true}: code

```
---
---

I     should      stay      as-is   !!
```

## prints {"mode":"copy"}: code

```
---
---

I     should      stay      as-is   !!

```
