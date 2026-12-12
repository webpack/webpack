## tokenizes: tokens

```
enter:list-ordered[0,23] enter:list-item[0,7] enter:list-item-prefix[0,2] enter:list-item-value[0,1] exit:list-item-value[0,1] enter:list-item-marker[1,2] exit:list-item-marker[1,2] exit:list-item-prefix[0,2] enter:chunk-text[3,6] enter:data[3,6] exit:data[3,6] exit:chunk-text[3,6] exit:list-item[0,7] enter:list-item[7,14] enter:list-item-prefix[7,9] enter:list-item-value[7,8] exit:list-item-value[7,8] enter:list-item-marker[8,9] exit:list-item-marker[8,9] exit:list-item-prefix[7,9] enter:chunk-text[10,13] enter:data[10,13] exit:data[10,13] exit:chunk-text[10,13] exit:list-item[7,14] enter:list-item[14,23] enter:list-item-prefix[14,18] enter:list-item-value[14,17] exit:list-item-value[14,17] enter:list-item-marker[17,18] exit:list-item-marker[17,18] exit:list-item-prefix[14,18] enter:chunk-text[19,22] enter:data[19,22] exit:data[19,22] exit:chunk-text[19,22] exit:list-item[14,23] exit:list-ordered[0,23] end=23
```

## parses: tree

```
Root[0,23]
  children: List[0,23] value=5 ordered
    children[0]: ListItem[0,7]
      children: Paragraph[3,7]
        children: Text[3,6] value="abc"
    children[1]: ListItem[7,14]
      children: Paragraph[10,14]
        children: Text[10,13] value="def"
    children[2]: ListItem[14,23]
      children: Paragraph[19,23]
        children: Text[19,22] value="ghi"
```

## prints {"mode":"beautify"}: code

```
5. abc
6. def
7. ghi
```

## prints {"mode":"copy"}: code

```
5. abc
1. def
999. ghi

```
