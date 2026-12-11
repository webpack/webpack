## tokenizes: tokens

```
enter:list-ordered[0,110] enter:list-item[0,13] enter:list-item-prefix[0,2] enter:list-item-value[0,1] exit:list-item-value[0,1] enter:list-item-marker[1,2] exit:list-item-marker[1,2] exit:list-item-prefix[0,2] enter:chunk-text[3,12] enter:data[3,12] exit:data[3,12] exit:chunk-text[3,12] exit:list-item[0,13] enter:list-item[13,34] enter:list-item-prefix[13,23] enter:list-item-value[13,22] exit:list-item-value[13,22] enter:list-item-marker[22,23] exit:list-item-marker[22,23] exit:list-item-prefix[13,23] enter:chunk-text[24,33] enter:data[24,33] exit:data[24,33] exit:chunk-text[24,33] exit:list-item[13,34] enter:line-ending-blank[34,35] exit:line-ending-blank[34,35] enter:list-item[35,110] enter:list-item-prefix[35,37] enter:list-item-value[35,36] exit:list-item-value[35,36] enter:list-item-marker[36,37] exit:list-item-marker[36,37] exit:list-item-prefix[35,37] enter:chunk-text[38,47] enter:data[38,47] exit:data[38,47] exit:chunk-text[38,47] enter:chunk-text[48,109] enter:data[48,109] exit:data[48,109] exit:chunk-text[48,109] exit:list-item[35,110] exit:list-ordered[0,110] end=110
```

## parses: tree

```
Root[0,110]
  children: List[0,110] value=1 ordered spread
    children[0]: ListItem[0,13]
      children: Paragraph[3,13]
        children: Text[3,12] value="list item"
    children[1]: ListItem[13,34]
      children: Paragraph[24,34]
        children: Text[24,33] value="list item"
    children[2]: ListItem[35,110]
      children: Paragraph[38,110]
        children[0]: Text[38,47] value="list item"
        children[1]: Text[47,48] value="\n"
        children[2]: Text[48,109] value="1000000000. ordered list marker can't have more than 9 digits"
```

## prints {"mode":"beautify"}: code

```
1. list item

2. list item

3. list item
   1000000000. ordered list marker can't have more than 9 digits
```

## prints {"mode":"copy"}: code

```
1. list item
999999999. list item

1. list item
1000000000. ordered list marker can't have more than 9 digits

```
