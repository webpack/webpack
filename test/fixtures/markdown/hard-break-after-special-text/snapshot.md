## tokenizes: tokens

```
enter:paragraph[0,6] enter:chunk-text[0,5] enter:data[0,2] exit:data[0,2] enter:hard-break-escape[2,4] exit:hard-break-escape[2,4] enter:data[4,5] exit:data[4,5] exit:chunk-text[0,5] exit:paragraph[0,6] enter:line-ending-blank[6,7] exit:line-ending-blank[6,7] enter:paragraph[7,15] enter:chunk-text[7,14] enter:data[7,11] exit:data[7,11] enter:hard-break-escape[11,13] exit:hard-break-escape[11,13] enter:data[13,14] exit:data[13,14] exit:chunk-text[7,14] exit:paragraph[7,15] enter:line-ending-blank[15,16] exit:line-ending-blank[15,16] enter:paragraph[16,23] enter:chunk-text[16,22] enter:data[16,17] exit:data[16,17] enter:character-escape[17,19] exit:character-escape[17,19] enter:hard-break-escape[19,21] exit:hard-break-escape[19,21] enter:data[21,22] exit:data[21,22] exit:chunk-text[16,22] exit:paragraph[16,23] end=23
```

## parses: tree

```
Root[0,23]
  children[0]: Paragraph[0,6]
    children[0]: Text[0,2] value="a*"
    children[1]: Break[2,4]
    children[2]: Text[4,5] value="b"
  children[1]: Definition[7,13] name="x" value="x" url[11,12]
  children[2]: Paragraph[13,15]
    children: Text[13,14] value="y"
  children[3]: Paragraph[16,23]
    children[0]: Text[16,17] value="a"
    children[1]: Text[17,19] value="\\"
    children[2]: Break[19,21]
    children[3]: Text[21,22] value="b"
```

## prints {"mode":"beautify"}: code

```
a*\
b

[x]: \\

y

a\\\
b
```

## prints {"mode":"copy"}: code

```
a*\
b

[x]:\
y

a\\\
b

```
