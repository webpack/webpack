## tokenizes: tokens

```
enter:list-unordered[0,6] enter:list-item[0,6] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[2,5] enter:data[2,5] exit:data[2,5] exit:chunk-text[2,5] exit:list-item[0,6] exit:list-unordered[0,6] enter:thematic-break[6,12] exit:thematic-break[6,12] enter:list-unordered[12,18] enter:list-item[12,18] enter:list-item-prefix[12,13] enter:list-item-marker[12,13] exit:list-item-marker[12,13] exit:list-item-prefix[12,13] enter:chunk-text[14,17] enter:data[14,17] exit:data[14,17] exit:chunk-text[14,17] exit:list-item[12,18] exit:list-unordered[12,18] end=18
```

## parses: tree

```
Root[0,18]
  children[0]: List[0,6]
    children: ListItem[0,6]
      children: Paragraph[2,6]
        children: Text[2,5] value="Foo"
  children[1]: ThematicBreak[6,12]
  children[2]: List[12,18]
    children: ListItem[12,18]
      children: Paragraph[14,18]
        children: Text[14,17] value="Bar"
```

## prints {"mode":"beautify"}: code

```
* Foo

***

* Bar
```

## prints {"mode":"copy"}: code

```
* Foo
* * *
* Bar

```
