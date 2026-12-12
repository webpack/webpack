## tokenizes: tokens

```
enter:list-unordered[0,47] enter:list-item[0,15] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[2,5] enter:data[2,5] exit:data[2,5] exit:chunk-text[2,5] enter:line-ending-blank[6,7] exit:line-ending-blank[6,7] enter:list-unordered[9,15] enter:list-item[9,15] enter:list-item-prefix[9,10] enter:list-item-marker[9,10] exit:list-item-marker[9,10] exit:list-item-prefix[9,10] enter:chunk-text[11,14] enter:data[11,14] exit:data[11,14] exit:chunk-text[11,14] exit:list-item[9,15] exit:list-unordered[9,15] exit:list-item[0,15] enter:line-ending-blank[15,16] exit:line-ending-blank[15,16] enter:list-item[16,31] enter:list-item-prefix[16,17] enter:list-item-marker[16,17] exit:list-item-marker[16,17] exit:list-item-prefix[16,17] enter:chunk-text[18,21] enter:data[18,21] exit:data[18,21] exit:chunk-text[18,21] enter:line-ending-blank[22,23] exit:line-ending-blank[22,23] enter:list-unordered[25,31] enter:list-item[25,31] enter:list-item-prefix[25,26] enter:list-item-marker[25,26] exit:list-item-marker[25,26] exit:list-item-prefix[25,26] enter:chunk-text[27,30] enter:data[27,30] exit:data[27,30] exit:chunk-text[27,30] exit:list-item[25,31] exit:list-unordered[25,31] exit:list-item[16,31] enter:line-ending-blank[31,32] exit:line-ending-blank[31,32] enter:list-item[32,47] enter:list-item-prefix[32,33] enter:list-item-marker[32,33] exit:list-item-marker[32,33] exit:list-item-prefix[32,33] enter:chunk-text[34,37] enter:data[34,37] exit:data[34,37] exit:chunk-text[34,37] enter:line-ending-blank[38,39] exit:line-ending-blank[38,39] enter:list-unordered[41,47] enter:list-item[41,47] enter:list-item-prefix[41,42] enter:list-item-marker[41,42] exit:list-item-marker[41,42] exit:list-item-prefix[41,42] enter:chunk-text[43,46] enter:data[43,46] exit:data[43,46] exit:chunk-text[43,46] exit:list-item[41,47] exit:list-unordered[41,47] exit:list-item[32,47] exit:list-unordered[0,47] end=47
```

## parses: tree

```
Root[0,47]
  children: List[0,47] spread
    children[0]: ListItem[0,15] spread
      children[0]: Paragraph[2,6]
        children: Text[2,5] value="123"
      children[1]: List[9,15]
        children: ListItem[9,15]
          children: Paragraph[11,15]
            children: Text[11,14] value="abc"
    children[1]: ListItem[16,31] spread
      children[0]: Paragraph[18,22]
        children: Text[18,21] value="456"
      children[1]: List[25,31]
        children: ListItem[25,31]
          children: Paragraph[27,31]
            children: Text[27,30] value="def"
    children[2]: ListItem[32,47] spread
      children[0]: Paragraph[34,38]
        children: Text[34,37] value="789"
      children[1]: List[41,47]
        children: ListItem[41,47]
          children: Paragraph[43,47]
            children: Text[43,46] value="ghi"
```

## prints {"mode":"beautify"}: code

```
- 123
  
  - abc

- 456
  
  - def

- 789
  
  - ghi
```

## prints {"mode":"copy"}: code

```
- 123

  - abc

- 456

  - def

- 789

  - ghi

```
