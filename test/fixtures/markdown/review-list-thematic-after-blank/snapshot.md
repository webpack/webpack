## tokenizes: tokens

```
enter:list-unordered[0,11] enter:list-item[0,11] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[2,3] enter:data[2,3] exit:data[2,3] exit:chunk-text[2,3] enter:line-ending-blank[4,5] exit:line-ending-blank[4,5] enter:thematic-break[7,11] exit:thematic-break[7,11] exit:list-item[0,11] exit:list-unordered[0,11] end=11
```

## parses: tree

```
Root[0,11]
  children: List[0,11]
    children: ListItem[0,11] spread
      children[0]: Paragraph[2,4]
        children: Text[2,3] value="a"
      children[1]: ThematicBreak[7,11]
```

## prints {"mode":"beautify"}: code

```
- a
  
  ***
```

## prints {"mode":"copy"}: code

```
- a

  ---

```
