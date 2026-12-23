## tokenizes: tokens

```
enter:list-unordered[0,14] enter:list-item[0,2] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] exit:list-item[0,2] enter:line-ending-blank[2,3] exit:line-ending-blank[2,3] enter:list-item[3,5] enter:list-item-prefix[3,4] enter:list-item-marker[3,4] exit:list-item-marker[3,4] exit:list-item-prefix[3,4] exit:list-item[3,5] enter:line-ending-blank[5,6] exit:line-ending-blank[5,6] enter:line-ending-blank[6,7] exit:line-ending-blank[6,7] enter:list-item[7,9] enter:list-item-prefix[7,8] enter:list-item-marker[7,8] exit:list-item-marker[7,8] exit:list-item-prefix[7,8] exit:list-item[7,9] enter:line-ending-blank[9,10] exit:line-ending-blank[9,10] enter:line-ending-blank[10,11] exit:line-ending-blank[10,11] enter:line-ending-blank[11,12] exit:line-ending-blank[11,12] enter:list-item[12,14] enter:list-item-prefix[12,13] enter:list-item-marker[12,13] exit:list-item-marker[12,13] exit:list-item-prefix[12,13] exit:list-item[12,14] exit:list-unordered[0,14] end=14
```

## parses: tree

```
Root[0,14]
  children: List[0,14] spread
    children[0]: ListItem[0,2]
    children[1]: ListItem[3,5]
    children[2]: ListItem[7,9]
    children[3]: ListItem[12,14]
```

## prints {"mode":"beautify"}: code

```
- 

- 

- 

- 
```

## prints {"mode":"copy"}: code

```
-

-


-



-

```
