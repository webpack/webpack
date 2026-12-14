## tokenizes: tokens

```
enter:list-unordered[0,70] enter:list-item[0,34] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[2,33] enter:data[2,33] exit:data[2,33] exit:chunk-text[2,33] exit:list-item[0,34] enter:list-item[34,70] enter:list-item-prefix[34,35] enter:list-item-marker[34,35] exit:list-item-marker[34,35] exit:list-item-prefix[34,35] enter:chunk-text[36,69] enter:html-text[36,42] exit:html-text[36,42] enter:data[42,46] exit:data[42,46] enter:html-text[46,53] exit:html-text[46,53] enter:data[53,69] exit:data[53,69] exit:chunk-text[36,69] exit:list-item[34,70] exit:list-unordered[0,70] end=70
```

## parses: tree

```
Root[0,70]
  children: List[0,70]
    children[0]: ListItem[0,34]
      children: Html[2,34] value="<div>html</div>            text\n"
    children[1]: ListItem[34,70]
      children: Paragraph[36,70]
        children[0]: Html[36,42] value="<span>"
        children[1]: Text[42,46] value="html"
        children[2]: Html[46,53] value="</span>"
        children[3]: Text[53,69] value="            text"
```

## prints {"mode":"beautify"}: code

```
- <div>html</div>            text
- <span>html</span>            text

```
