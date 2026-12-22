## tokenizes: tokens

```
enter:list-unordered[0,37] enter:list-item[0,37] enter:list-item-prefix[3,4] enter:list-item-marker[3,4] exit:list-item-marker[3,4] exit:list-item-prefix[3,4] enter:chunk-text[5,10] enter:data[5,10] exit:data[5,10] exit:chunk-text[5,10] enter:list-unordered[16,37] enter:list-item[16,24] enter:list-item-prefix[16,17] enter:list-item-marker[16,17] exit:list-item-marker[16,17] exit:list-item-prefix[16,17] enter:chunk-text[18,23] enter:data[18,23] exit:data[18,23] exit:chunk-text[18,23] exit:list-item[16,24] enter:list-item[28,37] enter:list-item-prefix[28,29] enter:list-item-marker[28,29] exit:list-item-marker[28,29] exit:list-item-prefix[28,29] enter:chunk-text[30,36] enter:data[30,36] exit:data[30,36] exit:chunk-text[30,36] exit:list-item[28,37] exit:list-unordered[16,37] exit:list-item[0,37] exit:list-unordered[0,37] enter:line-ending-blank[37,38] exit:line-ending-blank[37,38] enter:list-ordered[38,60] enter:list-item[38,60] enter:list-item-prefix[40,42] enter:list-item-value[40,41] exit:list-item-value[40,41] enter:list-item-marker[41,42] exit:list-item-marker[41,42] exit:list-item-prefix[40,42] enter:chunk-text[43,49] enter:data[43,49] exit:data[43,49] exit:chunk-text[43,49] enter:chunk-text[54,59] enter:data[54,59] exit:data[54,59] exit:chunk-text[54,59] exit:list-item[38,60] exit:list-ordered[38,60] end=60
```

## parses: tree

```
Root[0,60]
  children[0]: List[0,37]
    children: ListItem[0,37]
      children[0]: Paragraph[5,11]
        children: Text[5,10] value="apple"
      children[1]: List[16,37]
        children: ListItem[16,37]
          children: Paragraph[18,37]
            children[0]: Text[18,23] value="berry"
            children[1]: Text[23,24] value="\n"
            children[2]: Text[28,36] value="- cherry"
  children[1]: List[38,60] value=1 ordered
    children: ListItem[38,60]
      children: List[43,60] value=2 ordered
        children: ListItem[43,60]
          children: Paragraph[48,60]
            children[0]: Text[48,49] value="b"
            children[1]: Text[49,50] value="\n"
            children[2]: Text[54,59] value="- - c"
```

## prints {"mode":"beautify"}: code

```
- apple
  - berry
    \- cherry

1. 2) b
      \- \- c
```

## prints {"mode":"copy"}: code

```
   - apple
     - berry
    - cherry

  1. 2)   b
    - - c

```
