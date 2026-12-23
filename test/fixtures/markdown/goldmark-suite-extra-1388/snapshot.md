## tokenizes: tokens

```
enter:paragraph[0,9] enter:chunk-text[0,8] enter:character-escape[0,2] exit:character-escape[0,2] enter:character-escape[2,4] exit:character-escape[2,4] enter:character-escape[4,6] exit:character-escape[4,6] enter:data[6,8] exit:data[6,8] exit:chunk-text[0,8] exit:paragraph[0,9] enter:line-ending-blank[9,10] exit:line-ending-blank[9,10] enter:paragraph[10,21] enter:chunk-text[10,20] enter:character-escape[10,12] exit:character-escape[10,12] enter:character-escape[12,14] exit:character-escape[12,14] enter:character-escape[14,16] exit:character-escape[14,16] enter:character-escape[16,18] exit:character-escape[16,18] enter:data[18,20] exit:data[18,20] exit:chunk-text[10,20] exit:paragraph[10,21] enter:line-ending-blank[21,22] exit:line-ending-blank[21,22] enter:paragraph[22,35] enter:chunk-text[22,34] enter:character-escape[22,24] exit:character-escape[22,24] enter:character-escape[24,26] exit:character-escape[24,26] enter:character-escape[26,28] exit:character-escape[26,28] enter:character-escape[28,30] exit:character-escape[28,30] enter:character-escape[30,32] exit:character-escape[30,32] enter:data[32,34] exit:data[32,34] exit:chunk-text[22,34] exit:paragraph[22,35] end=35
```

## parses: tree

```
Root[0,35]
  children[0]: Paragraph[0,9]
    children[0]: Text[0,2] value="\\"
    children[1]: Text[2,4] value="\\"
    children[2]: Text[4,6] value="\\"
    children[3]: Text[6,7] value="\n"
    children[4]: Text[7,8] value="b"
  children[1]: Paragraph[10,21]
    children[0]: Text[10,12] value="\\"
    children[1]: Text[12,14] value="\\"
    children[2]: Text[14,16] value="\\"
    children[3]: Text[16,18] value="\\"
    children[4]: Text[18,19] value="\n"
    children[5]: Text[19,20] value="c"
  children[2]: Paragraph[22,35]
    children[0]: Text[22,24] value="\\"
    children[1]: Text[24,26] value="\\"
    children[2]: Text[26,28] value="\\"
    children[3]: Text[28,30] value="\\"
    children[4]: Text[30,32] value="\\"
    children[5]: Text[32,33] value="\n"
    children[6]: Text[33,34] value="d"
```

## prints {"mode":"beautify"}: code

```
\\\\\\
b

\\\\\\\\
c

\\\\\\\\\\
d
```

## prints {"mode":"copy"}: code

```
\\\\\\
b

\\\\\\\\
c

\\\\\\\\\\
d

```
