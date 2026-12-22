## tokenizes: tokens

```
enter:list-unordered[0,17] enter:list-item[0,17] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[2,7] enter:data[2,7] exit:data[2,7] exit:chunk-text[2,7] enter:line-ending-blank[8,9] exit:line-ending-blank[8,9] enter:chunk-text[11,12] enter:data[11,12] exit:data[11,12] exit:chunk-text[11,12] enter:list-unordered[15,17] enter:list-item[15,17] enter:list-item-prefix[15,16] enter:list-item-marker[15,16] exit:list-item-marker[15,16] exit:list-item-prefix[15,16] exit:list-item[15,17] exit:list-unordered[15,17] exit:list-item[0,17] exit:list-unordered[0,17] end=17
```

## parses: tree

```
Root[0,17]
  children: List[0,17]
    children: ListItem[0,17] spread
      children[0]: Paragraph[2,8]
        children: Text[2,7] value="[ ] x"
      children[1]: Heading[11,17] value=2 setext
        children: Text[11,12] value="y"
```

## prints {"mode":"beautify"}: code

```
- [ ] x
  
  y
  ---
```

## prints {"mode":"copy"}: code

```
- [ ] x

  y
  -

```
