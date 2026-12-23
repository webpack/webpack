## tokenizes: tokens

```
enter:list-unordered[0,19] enter:list-item[0,8] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[4,7] enter:data[4,7] exit:data[4,7] exit:chunk-text[4,7] exit:list-item[0,8] enter:line-ending-blank[8,9] exit:line-ending-blank[8,9] enter:list-item[9,11] enter:list-item-prefix[9,10] enter:list-item-marker[9,10] exit:list-item-marker[9,10] exit:list-item-prefix[9,10] exit:list-item[9,11] enter:line-ending-blank[11,12] exit:line-ending-blank[11,12] enter:list-item[12,19] enter:list-item-prefix[12,13] enter:list-item-marker[12,13] exit:list-item-marker[12,13] exit:list-item-prefix[12,13] enter:chunk-text[16,19] enter:data[16,19] exit:data[16,19] exit:chunk-text[16,19] exit:list-item[12,19] exit:list-unordered[0,19] end=19
```

## parses: tree

```
Root[0,19]
  children: List[0,19] spread
    children[0]: ListItem[0,8]
      children: Paragraph[4,8]
        children: Text[4,7] value="foo"
    children[1]: ListItem[9,11]
    children[2]: ListItem[12,19]
      children: Paragraph[16,19]
        children: Text[16,19] value="bar"
```

## prints {"mode":"beautify"}: code

```
* foo

* 

* bar
```

## prints {"mode":"copy"}: code

```
*   foo

*

*   bar
```
