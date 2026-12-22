## tokenizes: tokens

```
enter:list-ordered[0,23] enter:list-item[0,23] enter:list-item-prefix[0,2] enter:list-item-value[0,1] exit:list-item-value[0,1] enter:list-item-marker[1,2] exit:list-item-marker[1,2] exit:list-item-prefix[0,2] enter:chunk-text[3,4] enter:data[3,4] exit:data[3,4] exit:chunk-text[3,4] enter:list-unordered[8,23] enter:list-item[8,23] enter:list-item-prefix[8,9] enter:list-item-marker[8,9] exit:list-item-marker[8,9] exit:list-item-prefix[8,9] enter:chunk-text[10,11] enter:data[10,11] exit:data[10,11] exit:chunk-text[10,11] enter:line-ending-blank[12,13] exit:line-ending-blank[12,13] enter:chunk-text[18,22] enter:data[18,22] exit:data[18,22] exit:chunk-text[18,22] exit:list-item[8,23] exit:list-unordered[8,23] exit:list-item[0,23] exit:list-ordered[0,23] end=23
```

## parses: tree

```
Root[0,23]
  children: List[0,23] value=1 ordered
    children: ListItem[0,23]
      children[0]: Paragraph[3,5]
        children: Text[3,4] value="a"
      children[1]: List[8,23]
        children: ListItem[8,23] spread
          children[0]: Paragraph[10,12]
            children: Text[10,11] value="b"
          children[1]: Paragraph[18,23]
            children: Text[21,22] value="x"
```

## prints {"mode":"beautify"}: code

```
1. a
   - b
     
     x
```

## prints {"mode":"copy"}: code

```
1. a
   - b

       	x

```
