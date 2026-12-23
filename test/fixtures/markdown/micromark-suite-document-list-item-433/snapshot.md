## tokenizes: tokens

```
enter:line-ending-blank[0,1] exit:line-ending-blank[0,1] enter:list-ordered[1,5] enter:list-item[1,5] enter:list-item-prefix[1,3] enter:list-item-value[1,2] exit:list-item-value[1,2] enter:list-item-marker[2,3] exit:list-item-marker[2,3] exit:list-item-prefix[1,3] enter:chunk-text[4,5] enter:data[4,5] exit:data[4,5] exit:chunk-text[4,5] exit:list-item[1,5] exit:list-ordered[1,5] end=5
```

## parses: tree

```
Root[0,5]
  children: List[1,5] value=2 ordered
    children: ListItem[1,5]
      children: Paragraph[4,5]
        children: Text[4,5] value="a"
```

## prints {"mode":"beautify"}: code

```
2. a
```

## prints {"mode":"copy"}: code

```

2. a
```
