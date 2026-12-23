## tokenizes: tokens

```
enter:list-unordered[0,20] enter:list-item[0,11] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[2,10] enter:data[2,10] exit:data[2,10] exit:chunk-text[2,10] exit:list-item[0,11] enter:line-ending-blank[11,12] exit:line-ending-blank[11,12] enter:list-item[12,20] enter:list-item-prefix[12,13] enter:list-item-marker[12,13] exit:list-item-marker[12,13] exit:list-item-prefix[12,13] enter:chunk-text[14,19] enter:data[14,19] exit:data[14,19] exit:chunk-text[14,19] exit:list-item[12,20] exit:list-unordered[0,20] end=20
```

## parses: tree

```
Root[0,20]
  children: List[0,20] spread
    children[0]: ListItem[0,11]
      children: Code[2,11] value="test\n" indented
    children[1]: ListItem[12,20]
      children: Paragraph[14,20]
        children: Text[14,19] value="test2"
```

## prints {"mode":"beautify"}: code

```
-     test

- test2
```

## prints {"mode":"copy"}: code

```
-     test

- test2

```
