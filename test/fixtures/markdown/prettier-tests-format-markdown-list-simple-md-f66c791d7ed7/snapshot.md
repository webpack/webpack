## tokenizes: tokens

```
enter:list-unordered[0,18] enter:list-item[0,6] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[2,5] enter:data[2,5] exit:data[2,5] exit:chunk-text[2,5] exit:list-item[0,6] enter:list-item[6,12] enter:list-item-prefix[6,7] enter:list-item-marker[6,7] exit:list-item-marker[6,7] exit:list-item-prefix[6,7] enter:chunk-text[8,11] enter:data[8,11] exit:data[8,11] exit:chunk-text[8,11] exit:list-item[6,12] enter:list-item[12,18] enter:list-item-prefix[12,13] enter:list-item-marker[12,13] exit:list-item-marker[12,13] exit:list-item-prefix[12,13] enter:chunk-text[14,17] enter:data[14,17] exit:data[14,17] exit:chunk-text[14,17] exit:list-item[12,18] exit:list-unordered[0,18] end=18
```

## parses: tree

```
Root[0,18]
  children: List[0,18]
    children[0]: ListItem[0,6]
      children: Paragraph[2,6]
        children: Text[2,5] value="123"
    children[1]: ListItem[6,12]
      children: Paragraph[8,12]
        children: Text[8,11] value="456"
    children[2]: ListItem[12,18]
      children: Paragraph[14,18]
        children: Text[14,17] value="789"
```

## prints {"mode":"beautify"}: code

```
- 123
- 456
- 789
```

## prints {"mode":"copy"}: code

```
- 123
- 456
- 789

```
