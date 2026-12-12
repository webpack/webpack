## tokenizes: tokens

```
enter:thematic-break[0,4] exit:thematic-break[0,4] enter:setext-heading[4,11] enter:chunk-text[4,5] enter:data[4,5] exit:data[4,5] exit:chunk-text[4,5] enter:setext-heading-line[6,11] exit:setext-heading-line[6,11] exit:setext-heading[4,11] enter:setext-heading[11,20] enter:chunk-text[11,15] enter:data[11,15] exit:data[11,15] exit:chunk-text[11,15] enter:setext-heading-line[16,20] exit:setext-heading-line[16,20] exit:setext-heading[11,20] end=20
```

## parses: tree

```
Root[0,20]
  children[0]: ThematicBreak[0,4]
  children[1]: Heading[4,11] value=2 setext
    children: Text[4,5] value="x"
  children[2]: Heading[11,20] value=2 setext
    children: Text[11,15] value="body"
```

## prints {"mode":"beautify"}: code

```
***

x
---

body
---
```

## prints {"mode":"copy"}: code

```
---
x
--- 
body
---

```
