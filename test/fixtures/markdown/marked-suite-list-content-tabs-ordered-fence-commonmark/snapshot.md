## tokenizes: tokens

```
enter:list-ordered[0,25] enter:list-item[0,25] enter:list-item-prefix[0,2] enter:list-item-value[0,1] exit:list-item-value[0,1] enter:list-item-marker[1,2] exit:list-item-marker[1,2] exit:list-item-prefix[0,2] enter:chunk-text[3,6] enter:data[3,6] exit:data[3,6] exit:chunk-text[3,6] enter:chunk-text[10,17] enter:data[10,17] exit:data[10,17] exit:chunk-text[10,17] enter:chunk-text[21,24] enter:data[21,24] exit:data[21,24] exit:chunk-text[21,24] exit:list-item[0,25] exit:list-ordered[0,25] end=25
```

## parses: tree

```
Root[0,25]
  children: List[0,25] value=1 ordered
    children: ListItem[0,25]
      children: Code[3,25] value="foo\tbar\n"
```

## prints {"mode":"beautify"}: code

````
1. ```
   foo	bar
   ```
````

## prints {"mode":"copy"}: code

````
1. ```
   foo	bar
   ```

````
