## tokenizes: tokens

```
enter:list-unordered[0,12] enter:list-item[0,12] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[2,3] enter:data[2,3] exit:data[2,3] exit:chunk-text[2,3] enter:chunk-text[6,12] enter:html-text[6,12] exit:html-text[6,12] exit:chunk-text[6,12] exit:list-item[0,12] exit:list-unordered[0,12] end=12
```

## parses: tree

```
Root[0,12]
  children: List[0,12]
    children: ListItem[0,12]
      children: Paragraph[2,12]
        children[0]: Text[2,3] value="a"
        children[1]: Text[3,4] value="\n"
        children[2]: Html[6,12] value="<span>"
```

## prints {"mode":"beautify"}: code

```
"- a\r  <span>"
```
