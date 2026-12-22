## tokenizes: tokens

```
enter:list-ordered[0,3] enter:list-item[0,3] enter:list-item-prefix[0,2] enter:list-item-value[0,1] exit:list-item-value[0,1] enter:list-item-marker[1,2] exit:list-item-marker[1,2] exit:list-item-prefix[0,2] exit:list-item[0,3] exit:list-ordered[0,3] enter:paragraph[3,10] enter:chunk-text[3,9] enter:data[3,9] exit:data[3,9] exit:chunk-text[3,9] exit:paragraph[3,10] enter:list-ordered[10,13] enter:list-item[10,13] enter:list-item-prefix[10,12] enter:list-item-value[10,11] exit:list-item-value[10,11] enter:list-item-marker[11,12] exit:list-item-marker[11,12] exit:list-item-prefix[10,12] exit:list-item[10,13] exit:list-ordered[10,13] enter:paragraph[13,21] enter:chunk-text[13,20] enter:data[13,20] exit:data[13,20] exit:chunk-text[13,20] exit:paragraph[13,21] enter:list-ordered[21,24] enter:list-item[21,24] enter:list-item-prefix[21,23] enter:list-item-value[21,22] exit:list-item-value[21,22] enter:list-item-marker[22,23] exit:list-item-marker[22,23] exit:list-item-prefix[21,23] exit:list-item[21,24] exit:list-ordered[21,24] enter:paragraph[24,34] enter:chunk-text[24,33] enter:data[24,33] exit:data[24,33] exit:chunk-text[24,33] exit:paragraph[24,34] end=34
```

## parses: tree

```
Root[0,34]
  children[0]: List[0,3] value=1 ordered
    children: ListItem[0,3]
  children[1]: Paragraph[3,34]
    children[0]: Text[3,9] value="Monday"
    children[1]: Text[9,10] value="\n"
    children[2]: Text[10,12] value="2."
    children[3]: Text[12,13] value="\n"
    children[4]: Text[13,20] value="Tuesday"
    children[5]: Text[20,21] value="\n"
    children[6]: Text[21,23] value="3."
    children[7]: Text[23,24] value="\n"
    children[8]: Text[24,33] value="Wednesday"
```

## prints {"mode":"beautify"}: code

```
1. 

Monday
2.
Tuesday
3.
Wednesday
```

## prints {"mode":"copy"}: code

```
1.
Monday
2.
Tuesday
3.
Wednesday

```
