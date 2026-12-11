## tokenizes: tokens

```
enter:list-unordered[0,8] enter:list-item[0,8] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[2,7] enter:emphasis[2,5] enter:attention-sequence[2,3] exit:attention-sequence[2,3] enter:chunk-text[3,4] enter:data[3,4] exit:data[3,4] exit:chunk-text[3,4] enter:attention-sequence[4,5] exit:attention-sequence[4,5] exit:emphasis[2,5] enter:data[5,7] exit:data[5,7] exit:chunk-text[2,7] exit:list-item[0,8] exit:list-unordered[0,8] enter:list-unordered[8,16] enter:list-item[8,16] enter:list-item-prefix[8,9] enter:list-item-marker[8,9] exit:list-item-marker[8,9] exit:list-item-prefix[8,9] enter:chunk-text[10,15] enter:data[10,15] exit:data[10,15] exit:chunk-text[10,15] exit:list-item[8,16] exit:list-unordered[8,16] end=16
```

## parses: tree

```
Root[0,16]
  children[0]: List[0,8]
    children: ListItem[0,8]
      children: ThematicBreak[2,8]
  children[1]: List[8,16]
    children: ListItem[8,16]
      children: ThematicBreak[10,16]
```

## prints {"mode":"beautify"}: code

```
- ---

+ ---
```
