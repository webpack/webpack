## tokenizes: tokens

```
enter:list-unordered[0,19] enter:list-item[0,19] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[2,3] enter:data[2,3] exit:data[2,3] exit:chunk-text[2,3] enter:chunk-text[4,7] enter:data[4,7] exit:data[4,7] exit:chunk-text[4,7] enter:thematic-break[10,14] exit:thematic-break[10,14] enter:chunk-text[16,18] enter:data[16,18] exit:data[16,18] exit:chunk-text[16,18] exit:list-item[0,19] exit:list-unordered[0,19] end=19
```

## parses: tree

```
Root[0,19]
  children: List[0,19]
    children: ListItem[0,19]
      children[0]: Paragraph[2,8]
        children[0]: Text[2,3] value="_"
        children[1]: Text[3,4] value="\n"
        children[2]: Text[4,7] value="_**"
      children[1]: ThematicBreak[10,14]
      children[2]: Paragraph[16,19]
        children: Text[16,18] value="^_"
```

## prints {"mode":"beautify"}: code

```
* _
  _**
  ***
  ^_
```

## prints {"mode":"copy"}: code

```
* _
_**
  ___
  ^_

```
