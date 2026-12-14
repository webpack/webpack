## tokenizes: tokens

```
enter:list-unordered[0,19] enter:list-item[0,19] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[2,3] enter:data[2,3] exit:data[2,3] exit:chunk-text[2,3] enter:chunk-text[6,12] enter:html-text[6,12] exit:html-text[6,12] exit:chunk-text[6,12] enter:thematic-break[15,19] exit:thematic-break[15,19] exit:list-item[0,19] exit:list-unordered[0,19] end=19
```

## parses: tree

```
Root[0,19]
  children: List[0,19]
    children: ListItem[0,19]
      children[0]: Paragraph[2,13]
        children[0]: Text[2,3] value="a"
        children[1]: Text[3,4] value="\n"
        children[2]: Html[6,12] value="<span>"
      children[1]: ThematicBreak[15,19]
```

## prints {"mode":"beautify"}: code

```
- a
  <span>
  ***

```

## prints {"mode":"copy"}: code

```
- a
  <span>
  ___

```
