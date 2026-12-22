## tokenizes: tokens

```
enter:list-unordered[0,5] enter:list-item[0,4] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[2,3] enter:data[2,3] exit:data[2,3] exit:chunk-text[2,3] exit:list-item[0,4] enter:list-item[4,5] enter:list-item-prefix[4,5] enter:list-item-marker[4,5] exit:list-item-marker[4,5] exit:list-item-prefix[4,5] exit:list-item[4,5] exit:list-unordered[0,5] end=5
```

## parses: tree

```
Root[0,5]
  children: List[0,5]
    children[0]: ListItem[0,4]
      children: List[2,4]
        children: ListItem[2,4]
    children[1]: ListItem[4,5]
```

## prints {"mode":"beautify"}: code

```
- + 
- 
```

## prints {"mode":"copy"}: code

```
- +
-
```
