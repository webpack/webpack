## tokenizes: tokens

```
enter:thematic-break[0,4] exit:thematic-break[0,4] enter:thematic-break[4,8] exit:thematic-break[4,8] enter:line-ending-blank[8,9] exit:line-ending-blank[8,9] enter:atx-heading[9,19] enter:atx-heading-sequence[9,10] exit:atx-heading-sequence[9,10] enter:atx-heading-text[11,18] enter:chunk-text[11,18] enter:data[11,18] exit:data[11,18] exit:chunk-text[11,18] exit:atx-heading-text[11,18] exit:atx-heading[9,19] enter:line-ending-blank[19,20] exit:line-ending-blank[19,20] enter:paragraph[20,33] enter:chunk-text[20,32] enter:data[20,32] exit:data[20,32] exit:chunk-text[20,32] exit:paragraph[20,33] enter:line-ending-blank[33,34] exit:line-ending-blank[33,34] enter:thematic-break[34,38] exit:thematic-break[34,38] enter:line-ending-blank[38,39] exit:line-ending-blank[38,39] enter:paragraph[39,44] enter:chunk-text[39,43] enter:data[39,43] exit:data[39,43] exit:chunk-text[39,43] exit:paragraph[39,44] end=44
```

## parses: tree

```
Root[0,44]
  children[0]: ThematicBreak[0,4]
  children[1]: ThematicBreak[4,8]
  children[2]: Heading[9,19] value=1
    children: Text[11,18] value="Title 1"
  children[3]: Paragraph[20,33]
    children: Text[20,32] value="Hello, world"
  children[4]: ThematicBreak[34,38]
  children[5]: Paragraph[39,44]
    children: Text[39,43] value="text"
```

## prints {"mode":"beautify"}: code

```
***

***

# Title 1

Hello, world

***

text
```

## prints {"mode":"beautify","dialect":"gfm","frontmatter":true}: code

```
---
---

# Title 1

Hello, world

***

text
```

## prints {"mode":"minify","dialect":"gfm","frontmatter":true}: code

```
---
---

# Title 1

Hello, world

***

text
```

## prints {"mode":"copy"}: code

```
---
---

# Title 1

Hello, world

---

text

```
