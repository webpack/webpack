## tokenizes: tokens

```
enter:list-unordered[0,10] enter:list-item[0,10] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[2,3] enter:data[2,3] exit:data[2,3] exit:chunk-text[2,3] enter:chunk-text[6,9] enter:data[6,9] exit:data[6,9] exit:chunk-text[6,9] exit:list-item[0,10] exit:list-unordered[0,10] end=10
```

## parses: tree

```
Root[0,10]
  children: List[0,10]
    children: ListItem[0,10]
      children: Heading[2,10] value=2 setext
        children: Text[2,3] value="a"
```

## prints {"mode":"beautify"}: code

```
- a
  ---
```

## prints {"mode":"copy"}: code

```
- a
  ---

```
