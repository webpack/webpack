## tokenizes: tokens

```
enter:list-ordered[0,18] enter:list-item[0,5] enter:list-item-prefix[0,2] enter:list-item-value[0,1] exit:list-item-value[0,1] enter:list-item-marker[1,2] exit:list-item-marker[1,2] exit:list-item-prefix[0,2] enter:chunk-text[3,4] enter:data[3,4] exit:data[3,4] exit:chunk-text[3,4] exit:list-item[0,5] enter:list-item[5,18] enter:list-item-prefix[5,7] enter:list-item-value[5,6] exit:list-item-value[5,6] enter:list-item-marker[6,7] exit:list-item-marker[6,7] exit:list-item-prefix[5,7] enter:chunk-text[8,9] enter:data[8,9] exit:data[8,9] exit:chunk-text[8,9] enter:list-ordered[13,18] enter:list-item[13,18] enter:list-item-prefix[13,15] enter:list-item-value[13,14] exit:list-item-value[13,14] enter:list-item-marker[14,15] exit:list-item-marker[14,15] exit:list-item-prefix[13,15] enter:chunk-text[16,17] enter:data[16,17] exit:data[16,17] exit:chunk-text[16,17] exit:list-item[13,18] exit:list-ordered[13,18] exit:list-item[5,18] exit:list-ordered[0,18] end=18
```

## parses: tree

```
Root[0,18]
  children: List[0,18] value=1 ordered
    children[0]: ListItem[0,5]
      children: Paragraph[3,5]
        children: Text[3,4] value="a"
    children[1]: ListItem[5,18]
      children: Paragraph[8,18]
        children[0]: Text[8,9] value="a"
        children[1]: Text[9,10] value="\n"
        children[2]: Text[13,17] value="2. a"
```

## prints {"mode":"beautify"}: code

```
1. a
2. a
   2. a
```

## prints {"mode":"copy"}: code

```
1. a
2. a
   2. a

```
