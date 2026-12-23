## tokenizes: tokens

```
enter:list-unordered[0,4] enter:list-item[0,4] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[2,3] enter:data[2,3] exit:data[2,3] exit:chunk-text[2,3] exit:list-item[0,4] exit:list-unordered[0,4] enter:line-ending-blank[4,5] exit:line-ending-blank[4,5] enter:html-flow[5,13] exit:html-flow[5,13] enter:line-ending-blank[13,14] exit:line-ending-blank[13,14] enter:list-unordered[14,17] enter:list-item[14,17] enter:list-item-prefix[14,15] enter:list-item-marker[14,15] exit:list-item-marker[14,15] exit:list-item-prefix[14,15] enter:chunk-text[16,17] enter:data[16,17] exit:data[16,17] exit:chunk-text[16,17] exit:list-item[14,17] exit:list-unordered[14,17] end=17
```

## parses: tree

```
Root[0,17]
  children[0]: List[0,4]
    children: ListItem[0,4]
      children: Paragraph[2,4]
        children: Text[2,3] value="a"
  children[1]: Html[5,13] value="<!---->\n"
  children[2]: List[14,17]
    children: ListItem[14,17]
      children: Paragraph[16,17]
        children: Text[16,17] value="b"
```

## prints {"mode":"beautify"}: code

```
* a

<!---->

* b
```
