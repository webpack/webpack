## tokenizes: tokens

```
enter:list-ordered[0,21] enter:list-item[0,7] enter:list-item-prefix[0,2] enter:list-item-value[0,1] exit:list-item-value[0,1] enter:list-item-marker[1,2] exit:list-item-marker[1,2] exit:list-item-prefix[0,2] enter:chunk-text[3,6] enter:data[3,6] exit:data[3,6] exit:chunk-text[3,6] exit:list-item[0,7] enter:list-item[7,14] enter:list-item-prefix[7,9] enter:list-item-value[7,8] exit:list-item-value[7,8] enter:list-item-marker[8,9] exit:list-item-marker[8,9] exit:list-item-prefix[7,9] enter:chunk-text[10,13] enter:data[10,13] exit:data[10,13] exit:chunk-text[10,13] exit:list-item[7,14] enter:list-item[14,21] enter:list-item-prefix[14,16] enter:list-item-value[14,15] exit:list-item-value[14,15] enter:list-item-marker[15,16] exit:list-item-marker[15,16] exit:list-item-prefix[14,16] enter:chunk-text[17,20] enter:data[17,20] exit:data[17,20] exit:chunk-text[17,20] exit:list-item[14,21] exit:list-ordered[0,21] end=21
```

## parses: tree

```
Root[0,21]
  children: List[0,21] value=1 ordered
    children[0]: ListItem[0,7]
      children: Paragraph[3,7]
        children: Text[3,6] value="123"
    children[1]: ListItem[7,14]
      children: Paragraph[10,14]
        children: Text[10,13] value="456"
    children[2]: ListItem[14,21]
      children: Paragraph[17,21]
        children: Text[17,20] value="789"
```

## prints {"mode":"beautify"}: code

```
1. 123
2. 456
3. 789
```

## prints {"mode":"copy"}: code

```
1. 123
1. 456
1. 789

```
