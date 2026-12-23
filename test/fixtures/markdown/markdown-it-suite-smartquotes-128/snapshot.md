## tokenizes: tokens

```
enter:paragraph[0,20] enter:chunk-text[0,19] enter:data[0,6] exit:data[0,6] enter:hard-break-escape[6,8] exit:hard-break-escape[6,8] enter:data[8,19] exit:data[8,19] exit:chunk-text[0,19] exit:paragraph[0,20] enter:line-ending-blank[20,21] exit:line-ending-blank[20,21] enter:paragraph[21,41] enter:chunk-text[21,40] enter:data[21,31] exit:data[21,31] enter:hard-break-escape[31,33] exit:hard-break-escape[31,33] enter:data[33,40] exit:data[33,40] exit:chunk-text[21,40] exit:paragraph[21,41] end=41
```

## parses: tree

```
Root[0,41]
  children[0]: Paragraph[0,20]
    children[0]: Text[0,6] value="\"this\""
    children[1]: Break[6,8]
    children[2]: Text[8,19] value="and \"that\"."
  children[1]: Paragraph[21,41]
    children[0]: Text[21,31] value="\"this\" and"
    children[1]: Break[31,33]
    children[2]: Text[33,40] value="\"that\"."
```

## prints {"mode":"beautify"}: code

```
"this"\
and "that".

"this" and\
"that".
```

## prints {"mode":"copy"}: code

```
"this"\
and "that".

"this" and\
"that".

```
