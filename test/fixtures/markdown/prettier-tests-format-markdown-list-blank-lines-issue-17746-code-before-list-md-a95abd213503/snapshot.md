## tokenizes: tokens

```
enter:list-unordered[0,22] enter:list-item[0,14] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[2,7] enter:data[2,7] exit:data[2,7] exit:chunk-text[2,7] enter:list-unordered[10,14] enter:list-item[10,14] enter:list-item-prefix[10,11] enter:list-item-marker[10,11] exit:list-item-marker[10,11] exit:list-item-prefix[10,11] enter:chunk-text[12,13] enter:data[12,13] exit:data[12,13] exit:chunk-text[12,13] exit:list-item[10,14] exit:list-unordered[10,14] exit:list-item[0,14] enter:list-item[14,18] enter:list-item-prefix[14,15] enter:list-item-marker[14,15] exit:list-item-marker[14,15] exit:list-item-prefix[14,15] enter:chunk-text[16,17] enter:data[16,17] exit:data[16,17] exit:chunk-text[16,17] exit:list-item[14,18] enter:list-item[18,22] enter:list-item-prefix[18,19] enter:list-item-marker[18,19] exit:list-item-marker[18,19] exit:list-item-prefix[18,19] enter:chunk-text[20,21] enter:data[20,21] exit:data[20,21] exit:chunk-text[20,21] exit:list-item[18,22] exit:list-unordered[0,22] end=22
```

## parses: tree

```
Root[0,22]
  children: List[0,22]
    children[0]: ListItem[0,14]
      children[0]: Code[2,8] value="a\n" indented
      children[1]: List[10,14]
        children: ListItem[10,14]
          children: Paragraph[12,14]
            children: Text[12,13] value="b"
    children[1]: ListItem[14,18]
      children: Paragraph[16,18]
        children: Text[16,17] value="c"
    children[2]: ListItem[18,22]
      children: Paragraph[20,22]
        children: Text[20,21] value="d"
```

## prints {"mode":"beautify"}: code

```
-     a
  - b
- c
- d
```

## prints {"mode":"copy"}: code

```
-     a
  - b
- c
- d

```
