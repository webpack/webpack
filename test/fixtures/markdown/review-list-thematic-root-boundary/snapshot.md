## tokenizes: tokens

```
enter:list-unordered[0,4] enter:list-item[0,4] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[2,3] enter:data[2,3] exit:data[2,3] exit:chunk-text[2,3] exit:list-item[0,4] exit:list-unordered[0,4] enter:thematic-break[4,10] exit:thematic-break[4,10] enter:list-unordered[10,14] enter:list-item[10,14] enter:list-item-prefix[10,11] enter:list-item-marker[10,11] exit:list-item-marker[10,11] exit:list-item-prefix[10,11] enter:chunk-text[12,13] enter:data[12,13] exit:data[12,13] exit:chunk-text[12,13] exit:list-item[10,14] exit:list-unordered[10,14] end=14
```

## parses: tree

```
Root[0,14]
  children[0]: List[0,4]
    children: ListItem[0,4]
      children: Paragraph[2,4]
        children: Text[2,3] value="a"
  children[1]: ThematicBreak[4,10]
  children[2]: List[10,14]
    children: ListItem[10,14]
      children: Paragraph[12,14]
        children: Text[12,13] value="b"
```

## prints {"mode":"beautify"}: code

```
- a

***

- b
```

## prints {"mode":"copy"}: code

```
- a
- - -
- b

```
