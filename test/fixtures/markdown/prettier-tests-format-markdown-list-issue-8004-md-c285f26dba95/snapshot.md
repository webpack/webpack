## tokenizes: tokens

```
enter:list-unordered[0,35] enter:list-item[0,24] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[2,9] enter:data[2,9] exit:data[2,9] exit:chunk-text[2,9] enter:list-unordered[12,24] enter:list-item[12,24] enter:list-item-prefix[12,13] enter:list-item-marker[12,13] exit:list-item-marker[12,13] exit:list-item-prefix[12,13] enter:chunk-text[14,23] enter:data[14,23] exit:data[14,23] exit:chunk-text[14,23] exit:list-item[12,24] exit:list-unordered[12,24] exit:list-item[0,24] enter:line-ending-blank[24,25] exit:line-ending-blank[24,25] enter:list-item[25,35] enter:list-item-prefix[25,26] enter:list-item-marker[25,26] exit:list-item-marker[25,26] exit:list-item-prefix[25,26] enter:chunk-text[27,34] enter:data[27,34] exit:data[27,34] exit:chunk-text[27,34] exit:list-item[25,35] exit:list-unordered[0,35] end=35
```

## parses: tree

```
Root[0,35]
  children: List[0,35] spread
    children[0]: ListItem[0,24]
      children[0]: Paragraph[2,10]
        children: Text[2,9] value="Level 1"
      children[1]: List[12,24]
        children: ListItem[12,24]
          children: Paragraph[14,24]
            children: Text[14,23] value="Level 1-1"
    children[1]: ListItem[25,35]
      children: Paragraph[27,35]
        children: Text[27,34] value="Level 2"
```

## prints {"mode":"beautify"}: code

```
- Level 1
  - Level 1-1

- Level 2
```

## prints {"mode":"copy"}: code

```
- Level 1
  - Level 1-1

- Level 2

```
