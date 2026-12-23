## tokenizes: tokens

```
enter:html-flow[0,25] exit:html-flow[0,25] enter:line-ending-blank[25,26] exit:line-ending-blank[25,26] enter:list-unordered[26,54] enter:list-item[26,40] enter:list-item-prefix[26,27] enter:list-item-marker[26,27] exit:list-item-marker[26,27] exit:list-item-prefix[26,27] enter:chunk-text[28,39] enter:data[28,39] exit:data[28,39] exit:chunk-text[28,39] exit:list-item[26,40] enter:list-item[40,54] enter:list-item-prefix[40,41] enter:list-item-marker[40,41] exit:list-item-marker[40,41] exit:list-item-prefix[40,41] enter:chunk-text[42,53] enter:data[42,53] exit:data[42,53] exit:chunk-text[42,53] exit:list-item[40,54] exit:list-unordered[26,54] enter:html-flow[54,61] exit:html-flow[54,61] end=61
```

## parses: tree

```
Root[0,61]
  children[0]: Html[0,25] value="<div class=\"some-class\">\n"
  children[1]: List[26,54]
    children[0]: ListItem[26,40]
      children: Paragraph[28,40]
        children: Text[28,39] value="list item 1"
    children[1]: ListItem[40,54]
      children: Paragraph[42,54]
        children: Text[42,53] value="list item 2"
  children[2]: Html[54,61] value="</div>\n"
```

## prints {"mode":"beautify"}: code

```
<div class="some-class">

- list item 1
- list item 2

</div>

```

## prints {"mode":"copy"}: code

```
<div class="some-class">

- list item 1
- list item 2
</div>

```
