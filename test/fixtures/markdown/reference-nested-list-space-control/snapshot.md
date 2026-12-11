## tokenizes: tokens

```
enter:list-unordered[0,12] enter:list-item[0,12] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[2,3] enter:data[2,3] exit:data[2,3] exit:chunk-text[2,3] enter:list-unordered[6,12] enter:list-item[6,12] enter:list-item-prefix[8,9] enter:list-item-marker[8,9] exit:list-item-marker[8,9] exit:list-item-prefix[8,9] enter:chunk-text[10,11] enter:data[10,11] exit:data[10,11] exit:chunk-text[10,11] exit:list-item[6,12] exit:list-unordered[6,12] exit:list-item[0,12] exit:list-unordered[0,12] end=12
```

## parses: tree

```
Root[0,12]
  children: List[0,12]
    children: ListItem[0,12]
      children[0]: Paragraph[2,4]
        children: Text[2,3] value="a"
      children[1]: List[6,12]
        children: ListItem[6,12]
          children: Paragraph[10,12]
            children: Text[10,11] value="b"
```

## prints {"mode":"beautify"}: code

```
- a
  - b
```

## prints {"mode":"copy"}: code

```
- a
    - b

```
