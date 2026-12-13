## tokenizes: tokens

```
enter:thematic-break[0,4] exit:thematic-break[0,4] enter:list-unordered[4,13] enter:list-item[4,13] enter:list-item-prefix[4,5] enter:list-item-marker[4,5] exit:list-item-marker[4,5] exit:list-item-prefix[4,5] enter:chunk-text[6,12] enter:data[6,12] exit:data[6,12] exit:chunk-text[6,12] exit:list-item[4,13] exit:list-unordered[4,13] end=13
```

## parses: tree

```
Root[0,13]
  children[0]: ThematicBreak[0,4]
  children[1]: List[4,13]
    children: ListItem[4,13]
      children: List[6,13] value=2 ordered
        children: ListItem[6,13]
          children: Paragraph[9,13]
            children: Text[9,12] value="foo"
```

## prints {"mode":"beautify"}: code

```
***

- 2. foo
```

## prints {"mode":"copy"}: code

```
---
- 2. foo

```
