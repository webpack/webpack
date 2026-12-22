## tokenizes: tokens

```
enter:list-unordered[0,12] enter:list-item[0,12] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[2,7] enter:data[2,7] exit:data[2,7] exit:chunk-text[2,7] enter:list-unordered[10,12] enter:list-item[10,12] enter:list-item-prefix[10,11] enter:list-item-marker[10,11] exit:list-item-marker[10,11] exit:list-item-prefix[10,11] exit:list-item[10,12] exit:list-unordered[10,12] exit:list-item[0,12] exit:list-unordered[0,12] end=12
```

## parses: tree

```
Root[0,12]
  children: List[0,12]
    children: ListItem[0,12]
      children: Heading[2,12] value=2 setext
        children: Text[2,7] value="[ ] a"
```

## prints {"mode":"beautify"}: code

```
- [ ] a
  ---
```

## prints {"mode":"copy"}: code

```
- [ ] a
  -

```
