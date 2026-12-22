## tokenizes: tokens

```
enter:list-unordered[0,23] enter:list-item[0,19] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:list-ordered[5,19] enter:list-item[5,11] enter:list-item-prefix[6,8] enter:list-item-value[6,7] exit:list-item-value[6,7] enter:list-item-marker[7,8] exit:list-item-marker[7,8] exit:list-item-prefix[6,8] enter:chunk-text[9,10] enter:data[9,10] exit:data[9,10] exit:chunk-text[9,10] exit:list-item[5,11] enter:list-item[13,19] enter:list-item-prefix[14,16] enter:list-item-value[14,15] exit:list-item-value[14,15] enter:list-item-marker[15,16] exit:list-item-marker[15,16] exit:list-item-prefix[14,16] enter:chunk-text[17,18] enter:data[17,18] exit:data[17,18] exit:chunk-text[17,18] exit:list-item[13,19] exit:list-ordered[5,19] exit:list-item[0,19] enter:list-item[19,23] enter:list-item-prefix[19,20] enter:list-item-marker[19,20] exit:list-item-marker[19,20] exit:list-item-prefix[19,20] enter:chunk-text[21,22] enter:data[21,22] exit:data[21,22] exit:chunk-text[21,22] exit:list-item[19,23] exit:list-unordered[0,23] enter:line-ending-blank[23,24] exit:line-ending-blank[23,24] enter:list-ordered[24,40] enter:list-item[24,35] enter:list-item-prefix[24,26] enter:list-item-value[24,25] exit:list-item-value[24,25] enter:list-item-marker[25,26] exit:list-item-marker[25,26] exit:list-item-prefix[24,26] enter:list-unordered[31,35] enter:list-item[31,35] enter:list-item-prefix[31,32] enter:list-item-marker[31,32] exit:list-item-marker[31,32] exit:list-item-prefix[31,32] enter:chunk-text[33,34] enter:data[33,34] exit:data[33,34] exit:chunk-text[33,34] exit:list-item[31,35] exit:list-unordered[31,35] exit:list-item[24,35] enter:list-item[35,40] enter:list-item-prefix[35,37] enter:list-item-value[35,36] exit:list-item-value[35,36] enter:list-item-marker[36,37] exit:list-item-marker[36,37] exit:list-item-prefix[35,37] enter:chunk-text[38,39] enter:data[38,39] exit:data[38,39] exit:chunk-text[38,39] exit:list-item[35,40] exit:list-ordered[24,40] enter:line-ending-blank[40,41] exit:line-ending-blank[40,41] enter:list-unordered[41,50] enter:list-item[41,50] enter:list-item-prefix[41,42] enter:list-item-marker[41,42] exit:list-item-marker[41,42] exit:list-item-prefix[41,42] enter:list-unordered[46,50] enter:list-item[46,50] enter:list-item-prefix[46,47] enter:list-item-marker[46,47] exit:list-item-marker[46,47] exit:list-item-prefix[46,47] enter:chunk-text[48,49] enter:data[48,49] exit:data[48,49] exit:chunk-text[48,49] exit:list-item[46,50] exit:list-unordered[46,50] exit:list-item[41,50] exit:list-unordered[41,50] enter:line-ending-blank[50,51] exit:line-ending-blank[50,51] enter:list-unordered[51,54] enter:list-item[51,54] enter:list-item-prefix[51,52] enter:list-item-marker[51,52] exit:list-item-marker[51,52] exit:list-item-prefix[51,52] exit:list-item[51,54] exit:list-unordered[51,54] enter:line-ending-blank[54,55] exit:line-ending-blank[54,55] enter:list-ordered[55,63] enter:list-item[55,63] enter:list-item-prefix[58,60] enter:list-item-value[58,59] exit:list-item-value[58,59] enter:list-item-marker[59,60] exit:list-item-marker[59,60] exit:list-item-prefix[58,60] enter:chunk-text[61,62] enter:data[61,62] exit:data[61,62] exit:chunk-text[61,62] exit:list-item[55,63] exit:list-ordered[55,63] end=63
```

## parses: tree

```
Root[0,63]
  children[0]: List[0,23]
    children[0]: ListItem[0,19]
      children: List[5,19] value=1 ordered
        children[0]: ListItem[5,11]
          children: Paragraph[9,11]
            children: Text[9,10] value="a"
        children[1]: ListItem[13,19]
          children: Paragraph[17,19]
            children: Text[17,18] value="b"
    children[1]: ListItem[19,23]
      children: Paragraph[21,23]
        children: Text[21,22] value="c"
  children[1]: List[24,40] value=1 ordered
    children[0]: ListItem[24,35]
      children: List[31,35]
        children: ListItem[31,35]
          children: Paragraph[33,35]
            children: Text[33,34] value="a"
    children[1]: ListItem[35,40]
      children: Paragraph[38,40]
        children: Text[38,39] value="b"
  children[2]: List[41,50]
    children: ListItem[41,50]
      children: List[46,50]
        children: ListItem[46,50]
          children: Paragraph[48,50]
            children: Text[48,49] value="a"
  children[3]: List[51,54]
    children: ListItem[51,54]
  children[4]: List[55,63] value=1 ordered
    children: ListItem[55,63]
      children: Paragraph[61,63]
        children: Text[61,62] value="x"
```

## prints {"mode":"beautify"}: code

```
- 1. a
  2. b
- c

1. - a
2. b

* + a

- 

1. x
```

## prints {"mode":"copy"}: code

```
- 
   1. a
   2. b
- c

1. 
   - a
2. b

* 
  + a

- 

   1. x

```
