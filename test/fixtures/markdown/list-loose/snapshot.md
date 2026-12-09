## tokenizes: tokens

```
enter:list-unordered[0,4] enter:list-item[0,4] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[2,3] enter:data[2,3] exit:data[2,3] exit:chunk-text[2,3] exit:list-item[0,4] exit:list-unordered[0,4] enter:line-ending-blank[4,5] exit:line-ending-blank[4,5] enter:list-unordered[5,9] enter:list-item[5,9] enter:list-item-prefix[5,6] enter:list-item-marker[5,6] exit:list-item-marker[5,6] exit:list-item-prefix[5,6] enter:chunk-text[7,8] enter:data[7,8] exit:data[7,8] exit:chunk-text[7,8] exit:list-item[5,9] exit:list-unordered[5,9] enter:line-ending-blank[9,10] exit:line-ending-blank[9,10] enter:list-unordered[10,27] enter:list-item[10,27] enter:list-item-prefix[10,11] enter:list-item-marker[10,11] exit:list-item-marker[10,11] exit:list-item-prefix[10,11] enter:chunk-text[12,13] enter:data[12,13] exit:data[12,13] exit:chunk-text[12,13] enter:line-ending-blank[14,15] exit:line-ending-blank[14,15] enter:chunk-text[17,26] enter:data[17,26] exit:data[17,26] exit:chunk-text[17,26] exit:list-item[10,27] exit:list-unordered[10,27] end=27
```

## parses: tree

```
Root[0,27]
  children: List[0,27] spread
    children[0]: ListItem[0,4]
      children: Paragraph[2,4]
        children: Text[2,3] value="a"
    children[1]: ListItem[5,9]
      children: Paragraph[7,9]
        children: Text[7,8] value="b"
    children[2]: ListItem[10,27] spread
      children[0]: Paragraph[12,14]
        children: Text[12,13] value="c"
      children[1]: Paragraph[17,27]
        children: Text[17,26] value="continued"
```

## prints {"mode":"minify"}: code

```
- a

- b

- c
  
  continued
```
