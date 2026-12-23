## tokenizes: tokens

```
enter:list-unordered[0,13] enter:list-item[0,13] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:thematic-break[4,8] exit:thematic-break[4,8] enter:line-ending-blank[8,9] exit:line-ending-blank[8,9] enter:chunk-text[11,12] enter:data[11,12] exit:data[11,12] exit:chunk-text[11,12] exit:list-item[0,13] exit:list-unordered[0,13] end=13
```

## parses: tree

```
Root[0,13]
  children: List[0,13]
    children: ListItem[0,13] spread
      children[0]: ThematicBreak[4,8]
      children[1]: Paragraph[11,13]
        children: Text[11,12] value="b"
```

## prints {"mode":"beautify"}: code

```
- ***
  
  b
```

## prints {"mode":"copy"}: code

```
-
  ---

  b

```
