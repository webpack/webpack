## tokenizes: tokens

```
enter:list-unordered[0,2] enter:list-item[0,2] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] exit:list-item[0,2] exit:list-unordered[0,2] enter:line-ending-blank[2,3] exit:line-ending-blank[2,3] enter:line-ending-blank[3,4] exit:line-ending-blank[3,4] enter:paragraph[4,8] enter:chunk-text[4,7] enter:data[4,7] exit:data[4,7] exit:chunk-text[4,7] exit:paragraph[4,8] end=8
```

## parses: tree

```
Root[0,8]
  children[0]: List[0,2]
    children: ListItem[0,2]
  children[1]: Paragraph[4,8]
    children: Text[6,7] value="b"
```

## prints {"mode":"beautify"}: code

```
- 

b
```

## prints {"mode":"copy"}: code

```
-


  b

```
