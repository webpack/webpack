## tokenizes: tokens

```
enter:list-unordered[0,41] enter:list-item[0,41] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[2,3] enter:data[2,3] exit:data[2,3] exit:chunk-text[2,3] enter:line-ending-blank[4,5] exit:line-ending-blank[4,5] enter:chunk-text[7,13] enter:data[7,13] exit:data[7,13] exit:chunk-text[7,13] enter:chunk-text[16,21] enter:data[16,21] exit:data[16,21] exit:chunk-text[16,21] enter:chunk-text[24,31] enter:data[24,31] exit:data[24,31] exit:chunk-text[24,31] enter:line-ending-blank[32,33] exit:line-ending-blank[32,33] enter:thematic-break[35,41] exit:thematic-break[35,41] exit:list-item[0,41] exit:list-unordered[0,41] end=41
```

## parses: tree

```
Root[0,41]
  children: List[0,41]
    children: ListItem[0,41] spread
      children[0]: Paragraph[2,4]
        children: Text[2,3] value="a"
      children[1]: Html[7,32] value="<span>\n* * *\n</span>\n"
      children[2]: ThematicBreak[35,41]
```

## prints {"mode":"beautify"}: code

```
- a
  
  <span>
  * * *
  </span>
  
  ***

```

## prints {"mode":"copy"}: code

```
- a

  <span>
  * * *
  </span>

  * * *

```
