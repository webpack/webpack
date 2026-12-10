## tokenizes: tokens

```
enter:list-unordered[0,6] enter:list-item[0,6] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[2,5] enter:data[2,5] exit:data[2,5] exit:chunk-text[2,5] exit:list-item[0,6] exit:list-unordered[0,6] end=6
```

## parses: tree

```
Root[0,6]
  children: List[0,6]
    children: ListItem[0,6]
      children: Paragraph[2,6]
        children: Text[2,5] value="old"
```

## prints {"mode":"minify"}: code

```
- old
```

## prints {"mode":"beautify"}: code

```
- old
```
