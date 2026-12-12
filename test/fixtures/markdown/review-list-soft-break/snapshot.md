## tokenizes: tokens

```
enter:list-unordered[0,27] enter:list-item[0,12] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[2,5] enter:data[2,5] exit:data[2,5] exit:chunk-text[2,5] enter:chunk-text[8,11] enter:data[8,11] exit:data[8,11] exit:chunk-text[8,11] exit:list-item[0,12] enter:line-ending-blank[12,13] exit:line-ending-blank[12,13] enter:list-item[13,27] enter:list-item-prefix[13,14] enter:list-item-marker[13,14] exit:list-item-marker[13,14] exit:list-item-prefix[13,14] enter:chunk-text[15,26] enter:data[15,26] exit:data[15,26] exit:chunk-text[15,26] exit:list-item[13,27] exit:list-unordered[0,27] end=27
```

## parses: tree

```
Root[0,27]
  children: List[0,27] spread
    children[0]: ListItem[0,12]
      children: Paragraph[2,12]
        children[0]: Text[2,5] value="123"
        children[1]: Text[5,6] value="\n"
        children[2]: Text[8,11] value="456"
    children[1]: ListItem[13,27]
      children: Paragraph[15,27]
        children[0]: Text[15,18] value="123"
        children[1]: Text[18,23] value="\n"
        children[2]: Text[23,26] value="456"
```

## prints {"mode":"beautify"}: code

```
- 123
  456

- 123&#10;456
```

## prints {"mode":"copy"}: code

```
- 123
  456

- 123&#10;456

```
