## tokenizes: tokens

```
enter:line-ending-blank[0,1] exit:line-ending-blank[0,1] enter:line-ending-blank[1,2] exit:line-ending-blank[1,2] enter:list-unordered[2,12] enter:list-item[2,12] enter:list-item-prefix[2,3] enter:list-item-marker[2,3] exit:list-item-marker[2,3] exit:list-item-prefix[2,3] enter:chunk-text[4,5] enter:data[4,5] exit:data[4,5] exit:chunk-text[4,5] enter:line-ending-blank[6,7] exit:line-ending-blank[6,7] enter:line-ending-blank[7,8] exit:line-ending-blank[7,8] enter:chunk-text[10,11] enter:data[10,11] exit:data[10,11] exit:chunk-text[10,11] exit:list-item[2,12] exit:list-unordered[2,12] end=12
```

## parses: tree

```
Root[0,12]
  children: List[2,12]
    children: ListItem[2,12] spread
      children[0]: Paragraph[4,6]
        children: Text[4,5] value="a"
      children[1]: Paragraph[10,12]
        children: Text[10,11] value="b"
```

## prints {"mode":"beautify"}: code

```
- a
  
  b
```

## prints {"mode":"copy"}: code

```


- a


  b

```
