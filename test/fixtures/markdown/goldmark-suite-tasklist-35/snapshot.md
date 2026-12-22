## tokenizes: tokens

```
enter:list-unordered[0,14] enter:list-item[0,14] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[2,13] enter:data[2,6] exit:data[2,6] enter:data[6,10] exit:data[6,10] enter:data[10,13] exit:data[10,13] exit:chunk-text[2,13] exit:list-item[0,14] exit:list-unordered[0,14] end=14
```

## parses: tree

```
Root[0,14]
  children: List[0,14]
    children: ListItem[0,14]
      children: Paragraph[2,14]
        children: Text[2,13] value="test[x]=[x]"
```

## prints {"mode":"beautify"}: code

```
- test[x]=[x]
```

## prints {"mode":"copy"}: code

```
- test[x]=[x]

```
