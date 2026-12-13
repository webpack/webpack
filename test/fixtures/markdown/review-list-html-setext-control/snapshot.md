## tokenizes: tokens

```
enter:list-unordered[0,25] enter:list-item[0,25] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[2,3] enter:data[2,3] exit:data[2,3] exit:chunk-text[2,3] enter:chunk-text[6,9] enter:data[6,9] exit:data[6,9] exit:chunk-text[6,9] enter:chunk-text[12,18] enter:data[12,18] exit:data[12,18] exit:chunk-text[12,18] enter:chunk-text[21,24] enter:data[21,24] exit:data[21,24] exit:chunk-text[21,24] exit:list-item[0,25] exit:list-unordered[0,25] end=25
```

## parses: tree

```
Root[0,25]
  children: List[0,25]
    children: ListItem[0,25]
      children[0]: Heading[2,10] value=1 setext
        children: Text[2,3] value="a"
      children[1]: Html[12,25] value="<span>\n___\n"
```

## prints {"mode":"beautify"}: code

```
- a
  ===
  <span>
  ___
```

## prints {"mode":"copy"}: code

```
- a
  ===
  <span>
  ___

```
