## tokenizes: tokens

```
enter:list-unordered[0,8] enter:list-item[0,4] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[2,3] enter:data[2,3] exit:data[2,3] exit:chunk-text[2,3] exit:list-item[0,4] enter:list-item[4,8] enter:list-item-prefix[4,5] enter:list-item-marker[4,5] exit:list-item-marker[4,5] exit:list-item-prefix[4,5] enter:chunk-text[6,7] enter:data[6,7] exit:data[6,7] exit:chunk-text[6,7] exit:list-item[4,8] exit:list-unordered[0,8] enter:line-ending-blank[8,9] exit:line-ending-blank[8,9] enter:line-ending-blank[9,10] exit:line-ending-blank[9,10] end=10
```

## parses: tree

```
Root[0,10]
  children: List[0,8]
    children[0]: ListItem[0,4]
      children: Paragraph[2,4]
        children: Text[2,3] value="a"
    children[1]: ListItem[4,8]
      children: Paragraph[6,8]
        children: Text[6,7] value="b"
```

## prints {"mode":"beautify"}: code

```
* a
* b
```

## prints {"mode":"copy"}: code

```
* a
* b



```
