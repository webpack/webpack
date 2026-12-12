## tokenizes: tokens

```
enter:list-unordered[0,42] enter:list-item[0,42] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[2,7] enter:data[2,7] exit:data[2,7] exit:chunk-text[2,7] enter:chunk-text[10,16] enter:data[10,16] exit:data[10,16] exit:chunk-text[10,16] enter:chunk-text[19,26] enter:data[19,26] exit:data[19,26] exit:chunk-text[19,26] enter:chunk-text[29,35] enter:data[29,35] exit:data[29,35] exit:chunk-text[29,35] enter:chunk-text[38,41] enter:data[38,41] exit:data[38,41] exit:chunk-text[38,41] exit:list-item[0,42] exit:list-unordered[0,42] enter:line-ending-blank[42,43] exit:line-ending-blank[42,43] enter:list-ordered[43,96] enter:list-item[43,96] enter:list-item-prefix[43,45] enter:list-item-value[43,44] exit:list-item-value[43,44] enter:list-item-marker[44,45] exit:list-item-marker[44,45] exit:list-item-prefix[43,45] enter:chunk-text[47,54] enter:data[47,54] exit:data[47,54] exit:chunk-text[47,54] enter:chunk-text[58,65] enter:data[58,65] exit:data[58,65] exit:chunk-text[58,65] enter:chunk-text[68,75] enter:data[68,75] exit:data[68,75] exit:chunk-text[68,75] enter:chunk-text[79,86] enter:data[79,86] exit:data[79,86] exit:chunk-text[79,86] enter:chunk-text[91,96] enter:data[91,96] exit:data[91,96] exit:chunk-text[91,96] exit:list-item[43,96] exit:list-ordered[43,96] end=96
```

## parses: tree

```
Root[0,96]
  children[0]: List[0,42]
    children: ListItem[0,42]
      children: Paragraph[2,42]
        children[0]: Text[2,5] value="a a"
        children[1]: Break[5,8]
        children[2]: Text[11,14] value="b b"
        children[3]: Break[14,17]
        children[4]: Text[21,24] value="c c"
        children[5]: Break[24,27]
        children[6]: Text[30,33] value="d d"
        children[7]: Break[33,36]
        children[8]: Text[38,41] value="e e"
  children[1]: List[43,96] value=1 ordered
    children: ListItem[43,96]
      children: Paragraph[47,96]
        children[0]: Text[47,52] value="a a a"
        children[1]: Break[52,55]
        children[2]: Text[58,63] value="b b b"
        children[3]: Break[63,66]
        children[4]: Text[68,73] value="c c c"
        children[5]: Break[73,76]
        children[6]: Text[79,84] value="d d d"
        children[7]: Break[84,87]
        children[8]: Text[91,96] value="e e e"
```

## prints {"mode":"beautify"}: code

```
- a a\
  b b\
  c c\
  d d\
  e e

1. a a a\
   b b b\
   c c c\
   d d d\
   e e e
```

## prints {"mode":"copy"}: code

```
- a a  
   b b  
    c c  
   d d  
  e e

1.  a a a  
   b b b  
  c c c  
   d d d  
    e e e
```
