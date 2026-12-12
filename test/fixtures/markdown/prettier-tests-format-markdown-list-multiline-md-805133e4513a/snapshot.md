## tokenizes: tokens

```
enter:list-unordered[0,18] enter:list-item[0,18] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[2,5] enter:data[2,5] exit:data[2,5] exit:chunk-text[2,5] enter:chunk-text[8,11] enter:data[8,11] exit:data[8,11] exit:chunk-text[8,11] enter:chunk-text[14,17] enter:data[14,17] exit:data[14,17] exit:chunk-text[14,17] exit:list-item[0,18] exit:list-unordered[0,18] end=18
```

## parses: tree

```
Root[0,18]
  children: List[0,18]
    children: ListItem[0,18]
      children: Paragraph[2,18]
        children[0]: Text[2,5] value="123"
        children[1]: Text[5,6] value="\n"
        children[2]: Text[8,11] value="456"
        children[3]: Text[11,12] value="\n"
        children[4]: Text[14,17] value="789"
```

## prints {"mode":"beautify"}: code

```
- 123
  456
  789
```

## prints {"mode":"copy"}: code

```
- 123
  456
  789

```
