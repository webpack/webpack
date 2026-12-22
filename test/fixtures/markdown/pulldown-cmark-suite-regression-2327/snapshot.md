## tokenizes: tokens

```
enter:list-unordered[0,21] enter:list-item[0,21] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[4,12] enter:data[4,12] exit:data[4,12] exit:chunk-text[4,12] enter:chunk-text[15,20] enter:data[15,20] exit:data[15,20] exit:chunk-text[15,20] exit:list-item[0,21] exit:list-unordered[0,21] end=21
```

## parses: tree

```
Root[0,21]
  children: List[0,21]
    children: ListItem[0,21]
      children: Html[4,21] value="   <div>\n<div>\n"
```

## prints {"mode":"beautify"}: code

```
*
     <div>
  <div>

```
