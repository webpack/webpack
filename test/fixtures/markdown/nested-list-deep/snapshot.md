## tokenizes: tokens

```
enter:list-unordered[0,18] enter:list-item[0,18] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[2,3] enter:data[2,3] exit:data[2,3] exit:chunk-text[2,3] enter:list-unordered[6,18] enter:list-item[6,18] enter:list-item-prefix[6,7] enter:list-item-marker[6,7] exit:list-item-marker[6,7] exit:list-item-prefix[6,7] enter:chunk-text[8,9] enter:data[8,9] exit:data[8,9] exit:chunk-text[8,9] enter:list-unordered[14,18] enter:list-item[14,18] enter:list-item-prefix[14,15] enter:list-item-marker[14,15] exit:list-item-marker[14,15] exit:list-item-prefix[14,15] enter:chunk-text[16,17] enter:data[16,17] exit:data[16,17] exit:chunk-text[16,17] exit:list-item[14,18] exit:list-unordered[14,18] exit:list-item[6,18] exit:list-unordered[6,18] exit:list-item[0,18] exit:list-unordered[0,18] end=18
```

## parses: tree

```
Root[0,18]
  children: List[0,18]
    children: ListItem[0,18]
      children[0]: Paragraph[2,4]
        children: Text[2,3] value="a"
      children[1]: List[6,18]
        children: ListItem[6,18]
          children[0]: Paragraph[8,10]
            children: Text[8,9] value="b"
          children[1]: List[14,18]
            children: ListItem[14,18]
              children: Paragraph[16,18]
                children: Text[16,17] value="c"
```

## prints {"mode":"minify"}: code

```
- a
  - b
    - c
```

## prints {"mode":"beautify"}: code

```
- a
  - b
    - c
```
