## tokenizes: tokens

```
enter:list-unordered[0,6] enter:list-item[0,6] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[2,5] enter:data[2,5] exit:data[2,5] exit:chunk-text[2,5] exit:list-item[0,6] exit:list-unordered[0,6] enter:thematic-break[6,12] exit:thematic-break[6,12] enter:line-ending-blank[12,13] exit:line-ending-blank[12,13] enter:list-unordered[13,19] enter:list-item[13,19] enter:list-item-prefix[13,14] enter:list-item-marker[13,14] exit:list-item-marker[13,14] exit:list-item-prefix[13,14] enter:chunk-text[15,18] enter:data[15,18] exit:data[15,18] exit:chunk-text[15,18] exit:list-item[13,19] exit:list-unordered[13,19] enter:thematic-break[19,24] exit:thematic-break[19,24] enter:line-ending-blank[24,25] exit:line-ending-blank[24,25] enter:list-unordered[25,31] enter:list-item[25,31] enter:list-item-prefix[25,26] enter:list-item-marker[25,26] exit:list-item-marker[25,26] exit:list-item-prefix[25,26] enter:chunk-text[27,30] enter:data[27,30] exit:data[27,30] exit:chunk-text[27,30] exit:list-item[25,31] exit:list-unordered[25,31] enter:thematic-break[31,36] exit:thematic-break[31,36] end=36
```

## parses: tree

```
Root[0,36]
  children[0]: List[0,6]
    children: ListItem[0,6]
      children: Paragraph[2,6]
        children: Text[2,5] value="foo"
  children[1]: ThematicBreak[6,12]
  children[2]: List[13,19]
    children: ListItem[13,19]
      children: Paragraph[15,19]
        children: Text[15,18] value="bar"
  children[3]: ThematicBreak[19,24]
  children[4]: List[25,31]
    children: ListItem[25,31]
      children: Paragraph[27,31]
        children: Text[27,30] value="baz"
  children[5]: ThematicBreak[31,36]
```

## prints {"mode":"beautify"}: code

```
- foo

***

- bar

***

- baz

***
```

## prints {"mode":"copy"}: code

```
- foo
_	_	_

- bar
***	

- baz
---	

```
