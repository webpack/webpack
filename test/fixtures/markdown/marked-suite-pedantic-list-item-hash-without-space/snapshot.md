## tokenizes: tokens

```
enter:line-ending-blank[0,1] exit:line-ending-blank[0,1] enter:list-unordered[1,13] enter:list-item[1,13] enter:list-item-prefix[1,2] enter:list-item-marker[1,2] exit:list-item-marker[1,2] exit:list-item-prefix[1,2] enter:chunk-text[3,7] enter:data[3,7] exit:data[3,7] exit:chunk-text[3,7] enter:chunk-text[8,12] enter:data[8,12] exit:data[8,12] exit:chunk-text[8,12] exit:list-item[1,13] exit:list-unordered[1,13] end=13
```

## parses: tree

```
Root[0,13]
  children: List[1,13]
    children: ListItem[1,13]
      children: Paragraph[3,13]
        children[0]: Text[3,7] value="item"
        children[1]: Text[7,8] value="\n"
        children[2]: Text[8,12] value="#tag"
```

## prints {"mode":"beautify"}: code

```
- item
  #tag
```

## prints {"mode":"copy"}: code

```

- item
#tag

```
