## tokenizes: tokens

```
enter:list-unordered[0,28] enter:list-item[0,14] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[2,13] enter:data[2,13] exit:data[2,13] exit:chunk-text[2,13] exit:list-item[0,14] enter:list-item[14,28] enter:list-item-prefix[14,15] enter:list-item-marker[14,15] exit:list-item-marker[14,15] exit:list-item-prefix[14,15] enter:chunk-text[16,27] enter:data[16,27] exit:data[16,27] exit:chunk-text[16,27] exit:list-item[14,28] exit:list-unordered[0,28] enter:html-flow[28,68] exit:html-flow[28,68] end=68
```

## parses: tree

```
Root[0,68]
  children[0]: List[0,28]
    children[0]: ListItem[0,14]
      children: Paragraph[2,14]
        children: Text[2,13] value="list item 1"
    children[1]: ListItem[14,28]
      children: Paragraph[16,28]
        children: Text[16,27] value="list item 2"
  children[1]: Html[28,68] value="<div\nclass=\"some-class\">\nContent\n</div>\n"
```

## prints {"mode":"beautify"}: code

```
- list item 1
- list item 2

<div
class="some-class">
Content
</div>

```

## prints {"mode":"copy"}: code

```
- list item 1
- list item 2
<div
class="some-class">
Content
</div>

```
