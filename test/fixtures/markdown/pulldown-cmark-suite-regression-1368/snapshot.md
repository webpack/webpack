## tokenizes: tokens

```
enter:list-unordered[0,10] enter:list-item[0,2] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] exit:list-item[0,2] enter:line-ending-blank[2,3] exit:line-ending-blank[2,3] enter:list-item[3,10] enter:list-item-prefix[5,6] enter:list-item-marker[5,6] exit:list-item-marker[5,6] exit:list-item-prefix[5,6] enter:chunk-text[8,9] enter:data[8,9] exit:data[8,9] exit:chunk-text[8,9] exit:list-item[3,10] exit:list-unordered[0,10] end=10
```

## parses: tree

```
Root[0,10]
  children: List[0,10] spread
    children[0]: ListItem[0,2]
    children[1]: ListItem[3,10]
      children: Paragraph[8,10]
        children: Text[8,9] value="."
```

## prints {"mode":"beautify"}: code

```
- 

- .
```

## prints {"mode":"copy"}: code

```
-

  -  .

```
