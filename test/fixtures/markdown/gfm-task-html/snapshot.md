## tokenizes: tokens

```
enter:list-unordered[0,32] enter:list-item[0,19] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[2,18] enter:data[2,6] exit:data[2,6] enter:html-text[6,11] exit:html-text[6,11] enter:data[11,12] exit:data[11,12] enter:html-text[12,18] exit:html-text[12,18] exit:chunk-text[2,18] exit:list-item[0,19] enter:list-item[19,32] enter:list-item-prefix[19,20] enter:list-item-marker[19,20] exit:list-item-marker[19,20] exit:list-item-prefix[19,20] enter:chunk-text[21,31] enter:data[21,25] exit:data[21,25] enter:html-text[25,30] exit:html-text[25,30] enter:data[30,31] exit:data[30,31] exit:chunk-text[21,31] exit:list-item[19,32] exit:list-unordered[0,32] end=32
```

## parses: tree

```
Root[0,32]
  children: List[0,32]
    children[0]: ListItem[0,19]
      children: Paragraph[2,19]
        children[0]: Text[2,6] value="[ ] "
        children[1]: Html[6,11] value="<pre>"
        children[2]: Text[11,12] value="a"
        children[3]: Html[12,18] value="</pre>"
    children[1]: ListItem[19,32]
      children: Paragraph[21,32]
        children[0]: Text[21,25] value="[x] "
        children[1]: Html[25,30] value="<div>"
        children[2]: Text[30,31] value="b"
```

## prints {"mode":"beautify"}: code

```
- [ ] <pre>a</pre>
- [x] <div>b

```
