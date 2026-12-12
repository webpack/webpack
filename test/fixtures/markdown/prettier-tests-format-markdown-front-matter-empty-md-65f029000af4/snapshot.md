## tokenizes: tokens

```
enter:thematic-break[0,4] exit:thematic-break[0,4] enter:thematic-break[4,8] exit:thematic-break[4,8] enter:line-ending-blank[8,9] exit:line-ending-blank[8,9] enter:paragraph[9,25] enter:chunk-text[9,24] enter:strong[9,16] enter:attention-sequence[9,11] exit:attention-sequence[9,11] enter:chunk-text[11,14] enter:data[11,14] exit:data[11,14] exit:chunk-text[11,14] enter:attention-sequence[14,16] exit:attention-sequence[14,16] exit:strong[9,16] enter:data[16,17] exit:data[16,17] enter:strong[17,24] enter:attention-sequence[17,19] exit:attention-sequence[17,19] enter:chunk-text[19,22] enter:data[19,22] exit:data[19,22] exit:chunk-text[19,22] enter:attention-sequence[22,24] exit:attention-sequence[22,24] exit:strong[17,24] exit:chunk-text[9,24] exit:paragraph[9,25] end=25
```

## parses: tree

```
Root[0,25]
  children[0]: ThematicBreak[0,4]
  children[1]: ThematicBreak[4,8]
  children[2]: Paragraph[9,25]
    children[0]: Strong[9,16] underscore
      children: Text[11,14] value="123"
    children[1]: Text[16,17] value="\n"
    children[2]: Strong[17,24]
      children: Text[19,22] value="456"
```

## prints {"mode":"beautify"}: code

```
***

***

__123__
**456**
```

## prints {"mode":"beautify","dialect":"gfm","frontmatter":true}: code

```
---
---

__123__
**456**
```

## prints {"mode":"minify","dialect":"gfm","frontmatter":true}: code

```
---
---

__123__
**456**
```

## prints {"mode":"copy"}: code

```
---
---

__123__
**456**

```
