## tokenizes: tokens

```
enter:paragraph[0,6] enter:chunk-text[0,5] enter:data[0,5] exit:data[0,5] exit:chunk-text[0,5] exit:paragraph[0,6] enter:list-unordered[6,18] enter:list-item[6,18] enter:list-item-prefix[6,7] enter:list-item-marker[6,7] exit:list-item-marker[6,7] exit:list-item-prefix[6,7] enter:chunk-text[8,11] enter:data[8,11] exit:data[8,11] exit:chunk-text[8,11] enter:chunk-text[12,17] enter:data[12,17] exit:data[12,17] exit:chunk-text[12,17] exit:list-item[6,18] exit:list-unordered[6,18] end=18
```

## parses: tree

```
Root[0,18]
  children[0]: Paragraph[0,6]
    children: Text[0,5] value="a | b"
  children[1]: List[6,18]
    children: ListItem[6,18]
      children: Paragraph[8,18]
        children[0]: Text[8,11] value="| -"
        children[1]: Text[11,12] value="\n"
        children[2]: Text[12,17] value="1 | 2"
```

## prints {"mode":"beautify"}: code

```
a | b

- | -
  1 | 2
```

## prints {"mode":"copy"}: code

```
a | b
- | -
1 | 2

```
