## tokenizes: tokens

```
enter:list-unordered[0,18] enter:list-item[0,18] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[2,9] enter:data[2,9] exit:data[2,9] exit:chunk-text[2,9] enter:chunk-text[10,17] enter:data[10,17] exit:data[10,17] exit:chunk-text[10,17] exit:list-item[0,18] exit:list-unordered[0,18] end=18
```

## parses: tree

```
Root[0,18]
  children: List[0,18]
    children: ListItem[0,18]
      children: Html[2,18] value="   <div>\n   <div>\n"
```

## prints {"mode":"beautify"}: code

```
*
     <div>
     <div>

```

## prints {"mode":"copy"}: code

```
*
	 <div>
	 <div>

```
