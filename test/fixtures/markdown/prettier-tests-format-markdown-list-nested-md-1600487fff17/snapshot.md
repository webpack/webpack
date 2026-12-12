## tokenizes: tokens

```
enter:list-unordered[0,36] enter:list-item[0,36] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[2,9] enter:data[2,9] exit:data[2,9] exit:chunk-text[2,9] enter:list-unordered[12,36] enter:list-item[12,36] enter:list-item-prefix[12,13] enter:list-item-marker[12,13] exit:list-item-marker[12,13] exit:list-item-prefix[12,13] enter:chunk-text[14,21] enter:data[14,21] exit:data[14,21] exit:chunk-text[14,21] enter:list-unordered[26,36] enter:list-item[26,36] enter:list-item-prefix[26,27] enter:list-item-marker[26,27] exit:list-item-marker[26,27] exit:list-item-prefix[26,27] enter:chunk-text[28,35] enter:data[28,35] exit:data[28,35] exit:chunk-text[28,35] exit:list-item[26,36] exit:list-unordered[26,36] exit:list-item[12,36] exit:list-unordered[12,36] exit:list-item[0,36] exit:list-unordered[0,36] end=36
```

## parses: tree

```
Root[0,36]
  children: List[0,36]
    children: ListItem[0,36]
      children[0]: Paragraph[2,10]
        children: Text[2,9] value="Level 1"
      children[1]: List[12,36]
        children: ListItem[12,36]
          children[0]: Paragraph[14,22]
            children: Text[14,21] value="Level 2"
          children[1]: List[26,36]
            children: ListItem[26,36]
              children: Paragraph[28,36]
                children: Text[28,35] value="Level 3"
```

## prints {"mode":"beautify"}: code

```
- Level 1
  - Level 2
    - Level 3
```

## prints {"mode":"copy"}: code

```
- Level 1
  - Level 2
    - Level 3

```
