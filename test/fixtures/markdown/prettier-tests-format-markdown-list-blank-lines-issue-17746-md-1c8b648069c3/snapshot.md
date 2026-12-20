## tokenizes: tokens

```
enter:list-unordered[0,24] enter:list-item[0,11] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[2,3] enter:data[2,3] exit:data[2,3] exit:chunk-text[2,3] enter:line-ending-blank[4,5] exit:line-ending-blank[4,5] enter:list-unordered[7,11] enter:list-item[7,11] enter:list-item-prefix[7,8] enter:list-item-marker[7,8] exit:list-item-marker[7,8] exit:list-item-prefix[7,8] enter:chunk-text[9,10] enter:data[9,10] exit:data[9,10] exit:chunk-text[9,10] exit:list-item[7,11] exit:list-unordered[7,11] exit:list-item[0,11] enter:line-ending-blank[11,12] exit:line-ending-blank[11,12] enter:list-item[12,24] enter:list-item-prefix[12,13] enter:list-item-marker[12,13] exit:list-item-marker[12,13] exit:list-item-prefix[12,13] enter:chunk-text[14,15] enter:data[14,15] exit:data[14,15] exit:chunk-text[14,15] enter:line-ending-blank[16,17] exit:line-ending-blank[16,17] enter:line-ending-blank[17,18] exit:line-ending-blank[17,18] enter:list-unordered[20,24] enter:list-item[20,24] enter:list-item-prefix[20,21] enter:list-item-marker[20,21] exit:list-item-marker[20,21] exit:list-item-prefix[20,21] enter:chunk-text[22,23] enter:data[22,23] exit:data[22,23] exit:chunk-text[22,23] exit:list-item[20,24] exit:list-unordered[20,24] exit:list-item[12,24] exit:list-unordered[0,24] end=24
```

## parses: tree

```
Root[0,24]
  children: List[0,24] spread
    children[0]: ListItem[0,11] spread
      children[0]: Paragraph[2,4]
        children: Text[2,3] value="a"
      children[1]: List[7,11]
        children: ListItem[7,11]
          children: Paragraph[9,11]
            children: Text[9,10] value="b"
    children[1]: ListItem[12,24] spread
      children[0]: Paragraph[14,16]
        children: Text[14,15] value="c"
      children[1]: List[20,24]
        children: ListItem[20,24]
          children: Paragraph[22,24]
            children: Text[22,23] value="d"
```

## prints {"mode":"beautify"}: code

```
- a
  
  - b

- c
  
  - d
```

## prints {"mode":"copy"}: code

```
- a

  - b

- c


  - d

```
