## tokenizes: tokens

```
enter:list-unordered[0,28] enter:list-item[0,14] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[2,13] enter:data[2,13] exit:data[2,13] exit:chunk-text[2,13] exit:list-item[0,14] enter:list-item[14,28] enter:list-item-prefix[14,15] enter:list-item-marker[14,15] exit:list-item-marker[14,15] exit:list-item-prefix[14,15] enter:chunk-text[16,27] enter:data[16,27] exit:data[16,27] exit:chunk-text[16,27] exit:list-item[14,28] exit:list-unordered[0,28] enter:html-flow[28,68] exit:html-flow[28,68] enter:line-ending-blank[68,69] exit:line-ending-blank[68,69] enter:list-unordered[69,97] enter:list-item[69,83] enter:list-item-prefix[69,70] enter:list-item-marker[69,70] exit:list-item-marker[69,70] exit:list-item-prefix[69,70] enter:chunk-text[71,82] enter:data[71,82] exit:data[71,82] exit:chunk-text[71,82] exit:list-item[69,83] enter:list-item[83,97] enter:list-item-prefix[83,84] enter:list-item-marker[83,84] exit:list-item-marker[83,84] exit:list-item-prefix[83,84] enter:chunk-text[85,96] enter:data[85,96] exit:data[85,96] exit:chunk-text[85,96] exit:list-item[83,97] exit:list-unordered[69,97] enter:html-flow[97,114] exit:html-flow[97,114] end=114
```

## parses: tree

```
Root[0,114]
  children[0]: List[0,28]
    children[0]: ListItem[0,14]
      children: Paragraph[2,14]
        children: Text[2,13] value="list item 1"
    children[1]: ListItem[14,28]
      children: Paragraph[16,28]
        children: Text[16,27] value="list item 2"
  children[1]: Html[28,68] value="<div class=\"some-class\">\nContent\n</div>\n"
  children[2]: List[69,97]
    children[0]: ListItem[69,83]
      children: Paragraph[71,83]
        children: Text[71,82] value="list item 1"
    children[1]: ListItem[83,97]
      children: Paragraph[85,97]
        children: Text[85,96] value="list item 2"
  children[3]: Html[97,114] value="<!--\nComment\n-->\n"
```

## prints {"mode":"beautify"}: code

```
- list item 1
- list item 2

<div class="some-class">
Content
</div>

- list item 1
- list item 2

<!--
Comment
-->

```

## prints {"mode":"copy"}: code

```
- list item 1
- list item 2
<div class="some-class">
Content
</div>

- list item 1
- list item 2
<!--
Comment
-->

```
