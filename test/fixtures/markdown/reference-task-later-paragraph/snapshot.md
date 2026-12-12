## tokenizes: tokens

```
enter:list-unordered[0,21] enter:list-item[0,21] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[2,7] enter:data[2,7] exit:data[2,7] exit:chunk-text[2,7] enter:line-ending-blank[8,9] exit:line-ending-blank[8,9] enter:chunk-text[11,20] enter:data[11,20] exit:data[11,20] exit:chunk-text[11,20] exit:list-item[0,21] exit:list-unordered[0,21] end=21
```

## parses: tree

```
Root[0,21]
  children: List[0,21]
    children: ListItem[0,21] spread
      children[0]: Paragraph[2,8]
        children: Text[2,7] value="first"
      children[1]: Paragraph[11,21]
        children: Text[11,20] value="[ ] later"
```

## prints {"mode":"beautify"}: code

```
- first
  
  [ ] later
```

## prints {"mode":"copy"}: code

```
- first

  [ ] later

```
