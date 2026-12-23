## tokenizes: tokens

```
enter:line-ending-blank[0,1] exit:line-ending-blank[0,1] enter:list-unordered[1,18] enter:list-item[1,18] enter:list-item-prefix[1,2] enter:list-item-marker[1,2] exit:list-item-marker[1,2] exit:list-item-prefix[1,2] enter:chunk-text[3,4] enter:data[3,4] exit:data[3,4] exit:chunk-text[3,4] enter:chunk-text[7,12] enter:data[7,12] exit:data[7,12] exit:chunk-text[7,12] enter:chunk-text[13,17] enter:data[13,17] exit:data[13,17] exit:chunk-text[13,17] exit:list-item[1,18] exit:list-unordered[1,18] enter:line-ending-blank[18,19] exit:line-ending-blank[18,19] enter:paragraph[19,23] enter:chunk-text[19,22] enter:data[19,22] exit:data[19,22] exit:chunk-text[19,22] exit:paragraph[19,23] enter:line-ending-blank[23,24] exit:line-ending-blank[23,24] enter:list-unordered[24,40] enter:list-item[24,40] enter:list-item-prefix[24,25] enter:list-item-marker[24,25] exit:list-item-marker[24,25] exit:list-item-prefix[24,25] enter:chunk-text[26,27] enter:data[26,27] exit:data[26,27] exit:chunk-text[26,27] enter:chunk-text[30,35] enter:data[30,35] exit:data[30,35] exit:chunk-text[30,35] enter:chunk-text[36,39] enter:data[36,39] exit:data[36,39] exit:chunk-text[36,39] exit:list-item[24,40] exit:list-unordered[24,40] enter:line-ending-blank[40,41] exit:line-ending-blank[40,41] enter:paragraph[41,45] enter:chunk-text[41,44] enter:data[41,44] exit:data[41,44] exit:chunk-text[41,44] exit:paragraph[41,45] enter:line-ending-blank[45,46] exit:line-ending-blank[45,46] enter:list-unordered[46,66] enter:list-item[46,66] enter:list-item-prefix[46,47] enter:list-item-marker[46,47] exit:list-item-marker[46,47] exit:list-item-prefix[46,47] enter:chunk-text[48,49] enter:data[48,49] exit:data[48,49] exit:chunk-text[48,49] enter:chunk-text[52,57] enter:data[52,57] exit:data[52,57] exit:chunk-text[52,57] enter:chunk-text[58,63] enter:data[58,63] exit:data[58,63] exit:chunk-text[58,63] enter:chunk-text[64,65] enter:data[64,65] exit:data[64,65] exit:chunk-text[64,65] exit:list-item[46,66] exit:list-unordered[46,66] end=66
```

## parses: tree

```
Root[0,66]
  children[0]: List[1,18]
    children: ListItem[1,18]
      children: Paragraph[3,18]
        children[0]: Text[3,4] value="a"
        children[1]: Text[4,5] value="\n"
        children[2]: Text[11,12] value="b"
        children[3]: Text[12,13] value="\n"
        children[4]: Text[13,16] value="==="
  children[1]: Paragraph[19,23]
    children: Text[19,22] value="sep"
  children[2]: List[24,40]
    children: ListItem[24,40]
      children: Paragraph[26,40]
        children[0]: Text[26,27] value="a"
        children[1]: Text[27,28] value="\n"
        children[2]: Text[34,35] value="b"
        children[3]: Text[35,36] value="\n"
        children[4]: Text[36,38] value="--"
  children[3]: Paragraph[41,45]
    children: Text[41,44] value="sep"
  children[4]: List[46,66]
    children: ListItem[46,66]
      children: Paragraph[48,66]
        children[0]: Text[48,49] value="a"
        children[1]: Text[49,50] value="\n"
        children[2]: Text[56,57] value="b"
        children[3]: Text[57,58] value="\n"
        children[4]: Text[58,61] value="==="
        children[5]: Text[63,64] value="\n"
        children[6]: Text[64,65] value="c"
```

## prints {"mode":"beautify"}: code

```
- a
  b
  \=\=\=

sep

- a
  b
  \-\-

sep

- a
  b
  \=\=\=
  c
```

## prints {"mode":"copy"}: code

```

- a
      b
===	

sep

- a
      b
--	

sep

- a
      b
=== 	
c

```
