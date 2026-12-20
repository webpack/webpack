## tokenizes: tokens

```
enter:setext-heading[0,16] enter:chunk-text[0,7] enter:data[0,7] exit:data[0,7] exit:chunk-text[0,7] enter:setext-heading-line[8,16] exit:setext-heading-line[8,16] exit:setext-heading[0,16] enter:line-ending-blank[16,17] exit:line-ending-blank[16,17] enter:setext-heading[17,25] enter:chunk-text[17,20] enter:data[17,20] exit:data[17,20] exit:chunk-text[17,20] enter:setext-heading-line[21,25] exit:setext-heading-line[21,25] exit:setext-heading[17,25] end=25
```

## parses: tree

```
Root[0,25]
  children[0]: Heading[0,16] value=1 setext
    children: Text[0,7] value="Heading"
  children[1]: Heading[17,25] value=2 setext
    children: Text[17,20] value="Sub"
```

## prints {"mode":"beautify"}: code

```
Heading
===

Sub
---
```

## prints {"mode":"copy"}: code

```
Heading
=======

Sub
---

```
