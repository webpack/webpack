## tokenizes: tokens

```
enter:setext-heading[0,4] enter:chunk-text[0,1] enter:data[0,1] exit:data[0,1] exit:chunk-text[0,1] enter:setext-heading-line[2,4] exit:setext-heading-line[2,4] exit:setext-heading[0,4] enter:line-ending-blank[4,5] exit:line-ending-blank[4,5] enter:setext-heading[5,9] enter:chunk-text[5,6] enter:data[5,6] exit:data[5,6] exit:chunk-text[5,6] enter:setext-heading-line[7,9] exit:setext-heading-line[7,9] exit:setext-heading[5,9] enter:line-ending-blank[9,10] exit:line-ending-blank[9,10] enter:setext-heading[10,22] enter:chunk-text[10,11] enter:data[10,11] exit:data[10,11] exit:chunk-text[10,11] enter:setext-heading-line[12,22] exit:setext-heading-line[12,22] exit:setext-heading[10,22] enter:line-ending-blank[22,23] exit:line-ending-blank[22,23] enter:setext-heading[23,33] enter:chunk-text[23,26] enter:data[23,26] exit:data[23,26] exit:chunk-text[23,26] enter:setext-heading-line[27,33] exit:setext-heading-line[27,33] exit:setext-heading[23,33] enter:line-ending-blank[33,34] exit:line-ending-blank[33,34] enter:setext-heading[34,40] enter:chunk-text[34,37] enter:data[34,37] exit:data[34,37] exit:chunk-text[34,37] enter:setext-heading-line[38,40] exit:setext-heading-line[38,40] exit:setext-heading[34,40] end=40
```

## parses: tree

```
Root[0,40]
  children[0]: Heading[0,4] value=1 setext
    children: Text[0,1] value="a"
  children[1]: Heading[5,9] value=2 setext
    children: Text[5,6] value="b"
  children[2]: Heading[10,22] value=1 setext
    children: Text[10,11] value="c"
  children[3]: Heading[23,33] value=2 setext
    children: Text[25,26] value="d"
  children[4]: Heading[34,40] value=1 setext
    children[0]: Text[34,35] value="e"
    children[1]: Text[35,36] value="\n"
    children[2]: Text[36,37] value="f"
```

## prints {"mode":"beautify"}: code

```
a
===

b
---

c
===

d
---

e
f
===
```

## prints {"mode":"copy"}: code

```
a
=

b
-

c
=========

  d
  ---

e
f
=

```
