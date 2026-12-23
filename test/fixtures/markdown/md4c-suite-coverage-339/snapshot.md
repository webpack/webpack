## tokenizes: tokens

```
enter:list-unordered[0,10] enter:list-item[0,4] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[2,3] enter:data[2,3] exit:data[2,3] exit:chunk-text[2,3] exit:list-item[0,4] enter:line-ending-blank[4,5] exit:line-ending-blank[4,5] enter:line-ending-blank[5,6] exit:line-ending-blank[5,6] enter:list-item[6,10] enter:list-item-prefix[6,7] enter:list-item-marker[6,7] exit:list-item-marker[6,7] exit:list-item-prefix[6,7] enter:chunk-text[8,9] enter:data[8,9] exit:data[8,9] exit:chunk-text[8,9] exit:list-item[6,10] exit:list-unordered[0,10] end=10
```

## parses: tree

```
Root[0,10]
  children: List[0,10] spread
    children[0]: ListItem[0,4]
      children: Paragraph[2,4]
        children: Text[2,3] value="a"
    children[1]: ListItem[6,10]
      children: Paragraph[8,10]
        children: Text[8,9] value="b"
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
