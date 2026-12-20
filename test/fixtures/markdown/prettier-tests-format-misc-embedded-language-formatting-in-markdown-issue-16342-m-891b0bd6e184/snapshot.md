## tokenizes: tokens

```
enter:thematic-break[0,4] exit:thematic-break[0,4] enter:paragraph[4,9] enter:chunk-text[4,8] enter:data[4,8] exit:data[4,8] exit:chunk-text[4,8] exit:paragraph[4,9] enter:list-unordered[9,38] enter:list-item[9,18] enter:list-item-prefix[11,12] enter:list-item-marker[11,12] exit:list-item-marker[11,12] exit:list-item-prefix[11,12] enter:chunk-text[13,17] enter:data[13,17] exit:data[13,17] exit:chunk-text[13,17] exit:list-item[9,18] enter:line-ending-blank[18,19] exit:line-ending-blank[18,19] enter:list-item[19,28] enter:list-item-prefix[21,22] enter:list-item-marker[21,22] exit:list-item-marker[21,22] exit:list-item-prefix[21,22] enter:chunk-text[23,27] enter:data[23,27] exit:data[23,27] exit:chunk-text[23,27] exit:list-item[19,28] enter:line-ending-blank[28,29] exit:line-ending-blank[28,29] enter:list-item[29,38] enter:list-item-prefix[31,32] enter:list-item-marker[31,32] exit:list-item-marker[31,32] exit:list-item-prefix[31,32] enter:chunk-text[33,37] enter:data[33,37] exit:data[33,37] exit:chunk-text[33,37] exit:list-item[29,38] exit:list-unordered[9,38] enter:thematic-break[38,42] exit:thematic-break[38,42] enter:line-ending-blank[42,43] exit:line-ending-blank[42,43] enter:paragraph[43,52] enter:chunk-text[43,51] enter:data[43,51] exit:data[43,51] exit:chunk-text[43,51] exit:paragraph[43,52] end=52
```

## parses: tree

```
Root[0,52]
  children[0]: ThematicBreak[0,4]
  children[1]: Paragraph[4,9]
    children: Text[4,8] value="foo:"
  children[2]: List[9,38] spread
    children[0]: ListItem[9,18]
      children: Paragraph[13,18]
        children: Text[13,17] value="bar1"
    children[1]: ListItem[19,28]
      children: Paragraph[23,28]
        children: Text[23,27] value="bar2"
    children[2]: ListItem[29,38]
      children: Paragraph[33,38]
        children: Text[33,37] value="bar3"
  children[3]: ThematicBreak[38,42]
  children[4]: Paragraph[43,52]
    children: Text[43,51] value="Markdown"
```

## prints {"mode":"beautify"}: code

```
***

foo:

- bar1

- bar2

- bar3

***

Markdown
```

## prints {"mode":"beautify","dialect":"gfm","frontmatter":true}: code

```
---
foo:
  - bar1

  - bar2

  - bar3
---

Markdown
```

## prints {"mode":"minify","dialect":"gfm","frontmatter":true}: code

```
---
foo:
  - bar1

  - bar2

  - bar3
---

Markdown
```

## prints {"mode":"copy"}: code

```
---
foo:
  - bar1

  - bar2

  - bar3
---

Markdown

```
