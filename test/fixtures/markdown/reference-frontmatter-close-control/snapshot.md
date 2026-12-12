## tokenizes: tokens

```
enter:thematic-break[0,4] exit:thematic-break[0,4] enter:setext-heading[4,10] enter:chunk-text[4,5] enter:data[4,5] exit:data[4,5] exit:chunk-text[4,5] enter:setext-heading-line[6,10] exit:setext-heading-line[6,10] exit:setext-heading[4,10] enter:paragraph[10,15] enter:chunk-text[10,14] enter:data[10,14] exit:data[10,14] exit:chunk-text[10,14] exit:paragraph[10,15] end=15
```

## parses: tree

```
Root[0,15]
  children[0]: ThematicBreak[0,4]
  children[1]: Heading[4,10] value=2 setext
    children: Text[4,5] value="x"
  children[2]: Paragraph[10,15]
    children: Text[10,14] value="body"
```

## prints {"mode":"beautify"}: code

```
***

x
---

body
```

## prints {"mode":"copy"}: code

```
---
x
---
body

```
