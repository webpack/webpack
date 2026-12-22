## tokenizes: tokens

```
enter:list-unordered[0,6] enter:list-item[0,2] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] exit:list-item[0,2] enter:line-ending-blank[2,3] exit:line-ending-blank[2,3] enter:line-ending-blank[3,4] exit:line-ending-blank[3,4] enter:list-item[4,6] enter:list-item-prefix[4,5] enter:list-item-marker[4,5] exit:list-item-marker[4,5] exit:list-item-prefix[4,5] exit:list-item[4,6] exit:list-unordered[0,6] enter:line-ending-blank[6,7] exit:line-ending-blank[6,7] enter:paragraph[7,12] enter:chunk-text[7,11] enter:data[7,11] exit:data[7,11] exit:chunk-text[7,11] exit:paragraph[7,12] enter:line-ending-blank[12,13] exit:line-ending-blank[12,13] enter:list-ordered[13,22] enter:list-item[13,16] enter:list-item-prefix[13,15] enter:list-item-value[13,14] exit:list-item-value[13,14] enter:list-item-marker[14,15] exit:list-item-marker[14,15] exit:list-item-prefix[13,15] exit:list-item[13,16] enter:line-ending-blank[16,17] exit:line-ending-blank[16,17] enter:line-ending-blank[17,18] exit:line-ending-blank[17,18] enter:line-ending-blank[18,19] exit:line-ending-blank[18,19] enter:list-item[19,22] enter:list-item-prefix[19,21] enter:list-item-value[19,20] exit:list-item-value[19,20] enter:list-item-marker[20,21] exit:list-item-marker[20,21] exit:list-item-prefix[19,21] exit:list-item[19,22] exit:list-ordered[13,22] enter:line-ending-blank[22,23] exit:line-ending-blank[22,23] enter:paragraph[23,28] enter:chunk-text[23,27] enter:data[23,27] exit:data[23,27] exit:chunk-text[23,27] exit:paragraph[23,28] enter:line-ending-blank[28,29] exit:line-ending-blank[28,29] enter:list-unordered[29,41] enter:list-item[29,33] enter:list-item-prefix[29,30] enter:list-item-marker[29,30] exit:list-item-marker[29,30] exit:list-item-prefix[29,30] enter:chunk-text[31,32] enter:data[31,32] exit:data[31,32] exit:chunk-text[31,32] exit:list-item[29,33] enter:list-item[33,35] enter:list-item-prefix[33,34] enter:list-item-marker[33,34] exit:list-item-marker[33,34] exit:list-item-prefix[33,34] exit:list-item[33,35] enter:line-ending-blank[35,36] exit:line-ending-blank[35,36] enter:line-ending-blank[36,37] exit:line-ending-blank[36,37] enter:list-item[37,41] enter:list-item-prefix[37,38] enter:list-item-marker[37,38] exit:list-item-marker[37,38] exit:list-item-prefix[37,38] enter:chunk-text[39,40] enter:data[39,40] exit:data[39,40] exit:chunk-text[39,40] exit:list-item[37,41] exit:list-unordered[29,41] end=41
```

## parses: tree

```
Root[0,41]
  children[0]: List[0,6] spread
    children[0]: ListItem[0,2]
    children[1]: ListItem[4,6]
  children[1]: Paragraph[7,12]
    children: Text[7,11] value="text"
  children[2]: List[13,22] value=1 ordered spread
    children[0]: ListItem[13,16]
    children[1]: ListItem[19,22]
  children[3]: Paragraph[23,28]
    children: Text[23,27] value="text"
  children[4]: List[29,41] spread
    children[0]: ListItem[29,33]
      children: Paragraph[31,33]
        children: Text[31,32] value="a"
    children[1]: ListItem[33,35]
    children[2]: ListItem[37,41]
      children: Paragraph[39,41]
        children: Text[39,40] value="b"
```

## prints {"mode":"beautify"}: code

```
- 

- 

text

1. 

2. 

text

- a

- 

- b
```

## prints {"mode":"copy"}: code

```
-


-

text

1.



2.

text

- a
-


- b

```
