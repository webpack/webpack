## tokenizes: tokens

```
enter:list-ordered[0,23] enter:list-item[0,7] enter:list-item-prefix[0,2] enter:list-item-value[0,1] exit:list-item-value[0,1] enter:list-item-marker[1,2] exit:list-item-marker[1,2] exit:list-item-prefix[0,2] enter:chunk-text[3,6] enter:data[3,6] exit:data[3,6] exit:chunk-text[3,6] exit:list-item[0,7] enter:list-item[7,14] enter:list-item-prefix[7,9] enter:list-item-value[7,8] exit:list-item-value[7,8] enter:list-item-marker[8,9] exit:list-item-marker[8,9] exit:list-item-prefix[7,9] enter:chunk-text[10,13] enter:data[10,13] exit:data[10,13] exit:chunk-text[10,13] exit:list-item[7,14] enter:list-item[14,23] enter:list-item-prefix[14,16] enter:list-item-value[14,15] exit:list-item-value[14,15] enter:list-item-marker[15,16] exit:list-item-marker[15,16] exit:list-item-prefix[14,16] enter:chunk-text[17,22] enter:data[17,22] exit:data[17,22] exit:chunk-text[17,22] exit:list-item[14,23] exit:list-ordered[0,23] enter:line-ending-blank[23,24] exit:line-ending-blank[23,24] enter:thematic-break[24,28] exit:thematic-break[24,28] enter:line-ending-blank[28,29] exit:line-ending-blank[28,29] enter:list-ordered[29,53] enter:list-item[29,36] enter:list-item-prefix[29,31] enter:list-item-value[29,30] exit:list-item-value[29,30] enter:list-item-marker[30,31] exit:list-item-marker[30,31] exit:list-item-prefix[29,31] enter:chunk-text[32,35] enter:data[32,35] exit:data[32,35] exit:chunk-text[32,35] exit:list-item[29,36] enter:list-item[36,45] enter:list-item-prefix[36,38] enter:list-item-value[36,37] exit:list-item-value[36,37] enter:list-item-marker[37,38] exit:list-item-marker[37,38] exit:list-item-prefix[36,38] enter:chunk-text[39,44] enter:data[39,44] exit:data[39,44] exit:chunk-text[39,44] exit:list-item[36,45] enter:list-item[45,53] enter:list-item-prefix[45,47] enter:list-item-value[45,46] exit:list-item-value[45,46] enter:list-item-marker[46,47] exit:list-item-marker[46,47] exit:list-item-prefix[45,47] enter:chunk-text[48,52] enter:data[48,52] exit:data[48,52] exit:chunk-text[48,52] exit:list-item[45,53] exit:list-ordered[29,53] end=53
```

## parses: tree

```
Root[0,53]
  children[0]: List[0,23] value=1 ordered
    children[0]: ListItem[0,7]
      children: Paragraph[3,7]
        children: Text[3,6] value="one"
    children[1]: ListItem[7,14]
      children: Paragraph[10,14]
        children: Text[10,13] value="two"
    children[2]: ListItem[14,23]
      children: Paragraph[17,23]
        children: Text[17,22] value="three"
  children[1]: ThematicBreak[24,28]
  children[2]: List[29,53] value=2 ordered
    children[0]: ListItem[29,36]
      children: Paragraph[32,36]
        children: Text[32,35] value="two"
    children[1]: ListItem[36,45]
      children: Paragraph[39,45]
        children: Text[39,44] value="three"
    children[2]: ListItem[45,53]
      children: Paragraph[48,53]
        children: Text[48,52] value="four"
```

## prints {"mode":"beautify"}: code

```
1) one
2) two
3) three

***

2) two
3) three
4) four
```

## prints {"mode":"copy"}: code

```
1) one
2) two
3) three

***

2) two
3) three
4) four

```
