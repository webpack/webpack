## tokenizes: tokens

```
enter:list-unordered[0,58] enter:list-item[0,26] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[2,13] enter:data[2,13] exit:data[2,13] exit:chunk-text[2,13] enter:chunk-text[14,25] enter:html-text[14,17] exit:html-text[14,17] enter:data[17,21] exit:data[17,21] enter:html-text[21,25] exit:html-text[21,25] exit:chunk-text[14,25] exit:list-item[0,26] enter:list-item[26,58] enter:list-item-prefix[26,27] enter:list-item-marker[26,27] exit:list-item-marker[26,27] exit:list-item-prefix[26,27] enter:chunk-text[28,39] enter:data[28,39] exit:data[28,39] exit:chunk-text[28,39] enter:chunk-text[40,57] enter:html-text[40,46] exit:html-text[40,46] enter:data[46,50] exit:data[46,50] enter:html-text[50,57] exit:html-text[50,57] exit:chunk-text[40,57] exit:list-item[26,58] exit:list-unordered[0,58] end=58
```

## parses: tree

```
Root[0,58]
  children: List[0,58]
    children[0]: ListItem[0,26]
      children: Paragraph[2,26]
        children[0]: Text[2,13] value="list item 1"
        children[1]: Text[13,14] value="\n"
        children[2]: Html[14,17] value="<b>"
        children[3]: Text[17,21] value="bold"
        children[4]: Html[21,25] value="</b>"
    children[1]: ListItem[26,58]
      children: Paragraph[28,58]
        children[0]: Text[28,39] value="list item 2"
        children[1]: Text[39,40] value="\n"
        children[2]: Html[40,46] value="<span>"
        children[3]: Text[46,50] value="span"
        children[4]: Html[50,57] value="</span>"
```

## prints {"mode":"beautify"}: code

```
- list item 1
  <b>bold</b>
- list item 2
  <span>span</span>

```

## prints {"mode":"copy"}: code

```
- list item 1
<b>bold</b>
- list item 2
<span>span</span>

```
