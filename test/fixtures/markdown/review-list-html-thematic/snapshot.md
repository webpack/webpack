## tokenizes: tokens

```
enter:list-unordered[0,23] enter:list-item[0,23] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[2,7] enter:data[2,7] exit:data[2,7] exit:chunk-text[2,7] enter:chunk-text[10,13] enter:data[10,13] exit:data[10,13] exit:chunk-text[10,13] enter:chunk-text[16,22] enter:data[16,22] exit:data[16,22] exit:chunk-text[16,22] exit:list-item[0,23] exit:list-unordered[0,23] end=23
```

## parses: tree

```
Root[0,23]
  children: List[0,23]
    children: ListItem[0,23]
      children: Html[2,23] value="<div>\n___\n</div>\n"
```

## prints {"mode":"beautify"}: code

```
- <div>
  ___
  </div>
```

## prints {"mode":"copy"}: code

```
- <div>
  ___
  </div>

```
