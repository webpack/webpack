## tokenizes: tokens

```
enter:list-unordered[0,68] enter:list-item[0,23] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[2,22] enter:data[2,7] exit:data[2,7] enter:character-escape[7,9] exit:character-escape[7,9] enter:data[9,16] exit:data[9,16] enter:emphasis[16,22] enter:attention-sequence[16,17] exit:attention-sequence[16,17] enter:chunk-text[17,21] enter:data[17,21] exit:data[17,21] exit:chunk-text[17,21] enter:attention-sequence[21,22] exit:attention-sequence[21,22] exit:emphasis[16,22] exit:chunk-text[2,22] exit:list-item[0,23] enter:list-item[23,46] enter:list-item-prefix[23,24] enter:list-item-marker[23,24] exit:list-item-marker[23,24] exit:list-item-prefix[23,24] enter:chunk-text[25,45] enter:data[25,30] exit:data[25,30] enter:character-escape[30,32] exit:character-escape[30,32] enter:data[32,39] exit:data[32,39] enter:emphasis[39,45] enter:attention-sequence[39,40] exit:attention-sequence[39,40] enter:chunk-text[40,44] enter:data[40,44] exit:data[40,44] exit:chunk-text[40,44] enter:attention-sequence[44,45] exit:attention-sequence[44,45] exit:emphasis[39,45] exit:chunk-text[25,45] exit:list-item[23,46] enter:list-item[46,68] enter:list-item-prefix[46,47] enter:list-item-marker[46,47] exit:list-item-marker[46,47] exit:list-item-prefix[46,47] enter:chunk-text[48,67] enter:data[48,61] exit:data[48,61] enter:emphasis[61,67] enter:attention-sequence[61,62] exit:attention-sequence[61,62] enter:chunk-text[62,66] enter:data[62,66] exit:data[62,66] exit:chunk-text[62,66] enter:attention-sequence[66,67] exit:attention-sequence[66,67] exit:emphasis[61,67] exit:chunk-text[48,67] exit:list-item[46,68] exit:list-unordered[0,68] end=68
```

## parses: tree

```
Root[0,68]
  children: List[0,68]
    children[0]: ListItem[0,23]
      children: Paragraph[2,23]
        children[0]: Text[2,7] value="style"
        children[1]: Text[7,9] value="_"
        children[2]: Text[9,16] value="name = "
        children[3]: Emphasis[16,22]
          children: Text[17,21] value="dplr"
    children[1]: ListItem[23,46]
      children: Paragraph[25,46]
        children[0]: Text[25,30] value="style"
        children[1]: Text[30,32] value="_"
        children[2]: Text[32,39] value="name = "
        children[3]: Emphasis[39,45] underscore
          children: Text[40,44] value="dplr"
    children[2]: ListItem[46,68]
      children: Paragraph[48,68]
        children[0]: Text[48,61] value="style_name = "
        children[1]: Emphasis[61,67] underscore
          children: Text[62,66] value="dplr"
```

## prints {"mode":"beautify"}: code

```
- style\_name = *dplr*
- style\_name = _dplr_
- style_name = _dplr_
```

## prints {"mode":"copy"}: code

```
- style\_name = *dplr*
- style\_name = _dplr_
- style_name = _dplr_

```
