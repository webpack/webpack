## tokenizes: tokens

```
enter:list-unordered[0,24] enter:list-item[0,24] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[2,8] enter:data[2,8] exit:data[2,8] exit:chunk-text[2,8] enter:chunk-text[11,14] enter:data[11,14] exit:data[11,14] exit:chunk-text[11,14] enter:line-ending-blank[15,16] exit:line-ending-blank[15,16] enter:thematic-break[18,24] exit:thematic-break[18,24] exit:list-item[0,24] exit:list-unordered[0,24] end=24
```

## parses: tree

```
Root[0,24]
  children: List[0,24]
    children: ListItem[0,24] spread
      children[0]: Html[2,15] value="<span>\n___\n"
      children[1]: ThematicBreak[18,24]
```

## prints {"mode":"beautify"}: code

```
- <span>
  ___
  
  ***

```

## prints {"mode":"copy"}: code

```
- <span>
  ___

  * * *

```
