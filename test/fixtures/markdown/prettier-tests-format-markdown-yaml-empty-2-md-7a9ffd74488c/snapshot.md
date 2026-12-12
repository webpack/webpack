## tokenizes: tokens

```
enter:thematic-break[0,4] exit:thematic-break[0,4] enter:thematic-break[4,8] exit:thematic-break[4,8] enter:line-ending-blank[8,9] exit:line-ending-blank[8,9] enter:paragraph[9,17] enter:chunk-text[9,16] enter:data[9,16] exit:data[9,16] exit:chunk-text[9,16] exit:paragraph[9,17] end=17
```

## parses: tree

```
Root[0,17]
  children[0]: ThematicBreak[0,4]
  children[1]: ThematicBreak[4,8]
  children[2]: Paragraph[9,17]
    children: Text[9,16] value="Content"
```

## prints {"mode":"beautify"}: code

```
***

***

Content
```

## prints {"mode":"beautify","dialect":"gfm","frontmatter":true}: code

```
---
---

Content
```

## prints {"mode":"minify","dialect":"gfm","frontmatter":true}: code

```
---
---

Content
```

## prints {"mode":"copy"}: code

```
---
---

Content

```
