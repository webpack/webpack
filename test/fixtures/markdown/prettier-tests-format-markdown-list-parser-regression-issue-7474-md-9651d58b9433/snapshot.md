## tokenizes: tokens

```
enter:list-ordered[0,27] enter:list-item[0,20] enter:list-item-prefix[0,2] enter:list-item-value[0,1] exit:list-item-value[0,1] enter:list-item-marker[1,2] exit:list-item-marker[1,2] exit:list-item-prefix[0,2] enter:chunk-text[3,8] enter:data[3,8] exit:data[3,8] exit:chunk-text[3,8] enter:list-unordered[12,20] enter:list-item[12,20] enter:list-item-prefix[14,15] enter:list-item-marker[14,15] exit:list-item-marker[14,15] exit:list-item-prefix[14,15] enter:chunk-text[16,19] enter:data[16,19] exit:data[16,19] exit:chunk-text[16,19] exit:list-item[12,20] exit:list-unordered[12,20] exit:list-item[0,20] enter:list-item[20,27] enter:list-item-prefix[20,22] enter:list-item-value[20,21] exit:list-item-value[20,21] enter:list-item-marker[21,22] exit:list-item-marker[21,22] exit:list-item-prefix[20,22] enter:chunk-text[23,26] enter:data[23,26] exit:data[23,26] exit:chunk-text[23,26] exit:list-item[20,27] exit:list-ordered[0,27] end=27
```

## parses: tree

```
Root[0,27]
  children: List[0,27] value=1 ordered
    children[0]: ListItem[0,20]
      children: List[3,20]
        children: ListItem[3,20]
          children[0]: Paragraph[5,9]
            children: Text[5,8] value="XXX"
          children[1]: List[14,20]
            children: ListItem[14,20]
              children: Paragraph[16,20]
                children: Text[16,19] value="XXX"
    children[1]: ListItem[20,27]
      children: Paragraph[23,27]
        children: Text[23,26] value="XXX"
```

## prints {"mode":"beautify"}: code

```
1. - XXX
     - XXX
2. XXX
```

## prints {"mode":"copy"}: code

```
1. - XXX
     - XXX
2. XXX

```
