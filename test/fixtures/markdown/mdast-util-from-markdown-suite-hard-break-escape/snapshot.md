## tokenizes: tokens

```
enter:paragraph[0,5] enter:chunk-text[0,4] enter:data[0,1] exit:data[0,1] enter:hard-break-escape[1,3] exit:hard-break-escape[1,3] enter:data[3,4] exit:data[3,4] exit:chunk-text[0,4] exit:paragraph[0,5] enter:line-ending-blank[5,6] exit:line-ending-blank[5,6] enter:paragraph[6,13] enter:chunk-text[6,12] enter:data[6,7] exit:data[6,7] enter:hard-break-escape[7,9] exit:hard-break-escape[7,9] enter:data[9,12] exit:data[9,12] exit:chunk-text[6,12] exit:paragraph[6,13] enter:line-ending-blank[13,14] exit:line-ending-blank[13,14] enter:paragraph[14,21] enter:chunk-text[14,20] enter:data[14,17] exit:data[14,17] enter:hard-break-escape[17,19] exit:hard-break-escape[17,19] enter:data[19,20] exit:data[19,20] exit:chunk-text[14,20] exit:paragraph[14,21] end=21
```

## parses: tree

```
Root[0,21]
  children[0]: Paragraph[0,5]
    children[0]: Text[0,1] value="a"
    children[1]: Break[1,3]
    children[2]: Text[3,4] value="b"
  children[1]: Paragraph[6,13]
    children[0]: Text[6,7] value="c"
    children[1]: Break[7,9]
    children[2]: Text[11,12] value="d"
  children[2]: Paragraph[14,21]
    children[0]: Text[14,17] value="e  "
    children[1]: Break[17,19]
    children[2]: Text[19,20] value="f"
```

## prints {"mode":"beautify"}: code

```
a\
b

c\
d

e  \
f
```

## prints {"mode":"copy"}: code

```
a\
b

c\
  d

e  \
f

```
