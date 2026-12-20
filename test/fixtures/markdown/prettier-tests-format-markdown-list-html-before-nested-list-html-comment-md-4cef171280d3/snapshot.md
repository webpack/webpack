## tokenizes: tokens

```
enter:list-unordered[0,61] enter:list-item[0,31] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[2,3] enter:data[2,3] exit:data[2,3] exit:chunk-text[2,3] enter:line-ending-blank[4,5] exit:line-ending-blank[4,5] enter:chunk-text[7,23] enter:data[7,23] exit:data[7,23] exit:chunk-text[7,23] enter:line-ending-blank[24,25] exit:line-ending-blank[24,25] enter:list-unordered[27,31] enter:list-item[27,31] enter:list-item-prefix[27,28] enter:list-item-marker[27,28] exit:list-item-marker[27,28] exit:list-item-prefix[27,28] enter:chunk-text[29,30] enter:data[29,30] exit:data[29,30] exit:chunk-text[29,30] exit:list-item[27,31] exit:list-unordered[27,31] exit:list-item[0,31] enter:line-ending-blank[31,32] exit:line-ending-blank[31,32] enter:list-item[32,61] enter:list-item-prefix[32,33] enter:list-item-marker[32,33] exit:list-item-marker[32,33] exit:list-item-prefix[32,33] enter:chunk-text[34,35] enter:data[34,35] exit:data[34,35] exit:chunk-text[34,35] enter:chunk-text[38,54] enter:data[38,54] exit:data[38,54] exit:chunk-text[38,54] enter:list-unordered[57,61] enter:list-item[57,61] enter:list-item-prefix[57,58] enter:list-item-marker[57,58] exit:list-item-marker[57,58] exit:list-item-prefix[57,58] enter:chunk-text[59,60] enter:data[59,60] exit:data[59,60] exit:chunk-text[59,60] exit:list-item[57,61] exit:list-unordered[57,61] exit:list-item[32,61] exit:list-unordered[0,61] end=61
```

## parses: tree

```
Root[0,61]
  children: List[0,61] spread
    children[0]: ListItem[0,31] spread
      children[0]: Paragraph[2,4]
        children: Text[2,3] value="a"
      children[1]: Html[7,24] value="<!-- comment -->\n"
      children[2]: List[27,31]
        children: ListItem[27,31]
          children: Paragraph[29,31]
            children: Text[29,30] value="b"
    children[1]: ListItem[32,61]
      children[0]: Paragraph[34,36]
        children: Text[34,35] value="c"
      children[1]: Html[38,55] value="<!-- comment -->\n"
      children[2]: List[57,61]
        children: ListItem[57,61]
          children: Paragraph[59,61]
            children: Text[59,60] value="d"
```

## prints {"mode":"beautify"}: code

```
- a
  
  <!-- comment -->
  
  - b

- c
  <!-- comment -->
  - d

```

## prints {"mode":"copy"}: code

```
- a

  <!-- comment -->

  - b

- c
  <!-- comment -->
  - d

```
