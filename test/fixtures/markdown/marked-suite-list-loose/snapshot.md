## tokenizes: tokens

```
enter:list-unordered[0,36] enter:list-item[0,9] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[2,8] enter:data[2,8] exit:data[2,8] exit:chunk-text[2,8] exit:list-item[0,9] enter:list-item[9,36] enter:list-item-prefix[9,10] enter:list-item-marker[9,10] exit:list-item-marker[9,10] exit:list-item-prefix[9,10] enter:chunk-text[13,19] enter:data[13,19] exit:data[13,19] exit:chunk-text[13,19] enter:line-ending-blank[20,21] exit:line-ending-blank[20,21] enter:chunk-text[23,35] enter:data[23,35] exit:data[23,35] exit:chunk-text[23,35] exit:list-item[9,36] exit:list-unordered[0,36] end=36
```

## parses: tree

```
Root[0,36]
  children: List[0,36]
    children[0]: ListItem[0,9]
      children: Paragraph[2,9]
        children: Text[2,8] value="item 1"
    children[1]: ListItem[9,36] spread
      children[0]: Paragraph[13,20]
        children: Text[13,19] value="item 2"
      children[1]: Paragraph[23,36]
        children: Text[23,35] value="still item 2"
```

## prints {"mode":"beautify"}: code

```
- item 1
- item 2
  
  still item 2
```

## prints {"mode":"copy"}: code

```
- item 1
-
  item 2

  still item 2

```
