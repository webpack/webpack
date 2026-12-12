## tokenizes: tokens

```
enter:list-unordered[0,18] enter:list-item[0,6] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[2,5] enter:data[2,5] exit:data[2,5] exit:chunk-text[2,5] exit:list-item[0,6] enter:list-item[6,12] enter:list-item-prefix[6,7] enter:list-item-marker[6,7] exit:list-item-marker[6,7] exit:list-item-prefix[6,7] enter:chunk-text[8,11] enter:data[8,11] exit:data[8,11] exit:chunk-text[8,11] exit:list-item[6,12] enter:list-item[12,18] enter:list-item-prefix[12,13] enter:list-item-marker[12,13] exit:list-item-marker[12,13] exit:list-item-prefix[12,13] enter:chunk-text[14,17] enter:data[14,17] exit:data[14,17] exit:chunk-text[14,17] exit:list-item[12,18] exit:list-unordered[0,18] enter:line-ending-blank[18,19] exit:line-ending-blank[18,19] enter:list-unordered[19,37] enter:list-item[19,25] enter:list-item-prefix[19,20] enter:list-item-marker[19,20] exit:list-item-marker[19,20] exit:list-item-prefix[19,20] enter:chunk-text[21,24] enter:data[21,24] exit:data[21,24] exit:chunk-text[21,24] exit:list-item[19,25] enter:list-item[25,31] enter:list-item-prefix[25,26] enter:list-item-marker[25,26] exit:list-item-marker[25,26] exit:list-item-prefix[25,26] enter:chunk-text[27,30] enter:data[27,30] exit:data[27,30] exit:chunk-text[27,30] exit:list-item[25,31] enter:list-item[31,37] enter:list-item-prefix[31,32] enter:list-item-marker[31,32] exit:list-item-marker[31,32] exit:list-item-prefix[31,32] enter:chunk-text[33,36] enter:data[33,36] exit:data[33,36] exit:chunk-text[33,36] exit:list-item[31,37] exit:list-unordered[19,37] end=37
```

## parses: tree

```
Root[0,37]
  children[0]: List[0,18]
    children[0]: ListItem[0,6]
      children: Paragraph[2,6]
        children: Text[2,5] value="123"
    children[1]: ListItem[6,12]
      children: Paragraph[8,12]
        children: Text[8,11] value="123"
    children[2]: ListItem[12,18]
      children: Paragraph[14,18]
        children: Text[14,17] value="123"
  children[1]: List[19,37]
    children[0]: ListItem[19,25]
      children: Paragraph[21,25]
        children: Text[21,24] value="123"
    children[1]: ListItem[25,31]
      children: Paragraph[27,31]
        children: Text[27,30] value="123"
    children[2]: ListItem[31,37]
      children: Paragraph[33,37]
        children: Text[33,36] value="123"
```

## prints {"mode":"beautify"}: code

```
- 123
- 123
- 123

* 123
* 123
* 123
```

## prints {"mode":"copy"}: code

```
- 123
- 123
- 123

* 123
* 123
* 123

```
