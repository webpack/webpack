## tokenizes: tokens

```
enter:list-unordered[0,5] enter:list-item[0,2] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] exit:list-item[0,2] enter:line-ending-blank[2,3] exit:line-ending-blank[2,3] enter:list-item[3,5] enter:list-item-prefix[3,4] enter:list-item-marker[3,4] exit:list-item-marker[3,4] exit:list-item-prefix[3,4] exit:list-item[3,5] exit:list-unordered[0,5] end=5
```

## parses: tree

```
Root[0,5]
  children: List[0,5] spread
    children[0]: ListItem[0,2]
    children[1]: ListItem[3,5]
```

## prints {"mode":"beautify"}: code

```
- 

- 
```

## prints {"mode":"copy"}: code

```
-

-

```
