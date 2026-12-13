## tokenizes: tokens

```
enter:list-unordered[0,12] enter:list-item[0,12] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[2,3] enter:data[2,3] exit:data[2,3] exit:chunk-text[2,3] enter:thematic-break[6,12] exit:thematic-break[6,12] exit:list-item[0,12] exit:list-unordered[0,12] end=12
```

## parses: tree

```
Root[0,12]
  children: List[0,12]
    children: ListItem[0,12]
      children[0]: Paragraph[2,4]
        children: Text[2,3] value="a"
      children[1]: ThematicBreak[6,12]
```

## prints {"mode":"beautify"}: code

```
- a
  ***
```

## prints {"mode":"copy"}: code

```
- a
  - - -

```
