## tokenizes: tokens

```
enter:list-ordered[0,17] enter:list-item[0,5] enter:list-item-prefix[0,2] enter:list-item-value[0,1] exit:list-item-value[0,1] enter:list-item-marker[1,2] exit:list-item-marker[1,2] exit:list-item-prefix[0,2] enter:chunk-text[3,4] enter:data[3,4] exit:data[3,4] exit:chunk-text[3,4] exit:list-item[0,5] enter:list-item[5,17] enter:list-item-prefix[5,9] enter:list-item-value[5,8] exit:list-item-value[5,8] enter:list-item-marker[8,9] exit:list-item-marker[8,9] exit:list-item-prefix[5,9] enter:chunk-text[10,11] enter:data[10,11] exit:data[10,11] exit:chunk-text[10,11] enter:chunk-text[15,16] enter:data[15,16] exit:data[15,16] exit:chunk-text[15,16] exit:list-item[5,17] exit:list-ordered[0,17] end=17
```

## parses: tree

```
Root[0,17]
  children: List[0,17] value=1 ordered
    children[0]: ListItem[0,5]
      children: Paragraph[3,5]
        children: Text[3,4] value="a"
    children[1]: ListItem[5,17]
      children: Paragraph[10,17]
        children[0]: Text[10,11] value="b"
        children[1]: Text[11,12] value="\n"
        children[2]: Text[15,16] value="c"
```

## prints {"mode":"beautify"}: code

```
1. a
2. b
   c
```

## prints {"mode":"copy"}: code

```
1. a
100. b
   c

```
