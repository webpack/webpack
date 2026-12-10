## tokenizes: tokens

```
enter:list-unordered[0,4] enter:list-item[0,4] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[2,3] enter:data[2,3] exit:data[2,3] exit:chunk-text[2,3] exit:list-item[0,4] exit:list-unordered[0,4] enter:line-ending-blank[4,5] exit:line-ending-blank[4,5] enter:list-unordered[5,9] enter:list-item[5,9] enter:list-item-prefix[5,6] enter:list-item-marker[5,6] exit:list-item-marker[5,6] exit:list-item-prefix[5,6] enter:chunk-text[7,8] enter:data[7,8] exit:data[7,8] exit:chunk-text[7,8] exit:list-item[5,9] exit:list-unordered[5,9] enter:line-ending-blank[9,10] exit:line-ending-blank[9,10] enter:list-ordered[10,15] enter:list-item[10,15] enter:list-item-prefix[10,12] enter:list-item-value[10,11] exit:list-item-value[10,11] enter:list-item-marker[11,12] exit:list-item-marker[11,12] exit:list-item-prefix[10,12] enter:chunk-text[13,14] enter:data[13,14] exit:data[13,14] exit:chunk-text[13,14] exit:list-item[10,15] exit:list-ordered[10,15] enter:line-ending-blank[15,16] exit:line-ending-blank[15,16] enter:list-ordered[16,21] enter:list-item[16,21] enter:list-item-prefix[16,18] enter:list-item-value[16,17] exit:list-item-value[16,17] enter:list-item-marker[17,18] exit:list-item-marker[17,18] exit:list-item-prefix[16,18] enter:chunk-text[19,20] enter:data[19,20] exit:data[19,20] exit:chunk-text[19,20] exit:list-item[16,21] exit:list-ordered[16,21] end=21
```

## parses: tree

```
Root[0,21]
  children[0]: List[0,4]
    children: ListItem[0,4]
      children: Paragraph[2,4]
        children: Text[2,3] value="a"
  children[1]: List[5,9]
    children: ListItem[5,9]
      children: Paragraph[7,9]
        children: Text[7,8] value="b"
  children[2]: List[10,15] value=1 ordered
    children: ListItem[10,15]
      children: Paragraph[13,15]
        children: Text[13,14] value="c"
  children[3]: List[16,21] value=1 ordered
    children: ListItem[16,21]
      children: Paragraph[19,21]
        children: Text[19,20] value="d"
```

## prints {"mode":"minify"}: code

```
- a

+ b

1) c

1. d
```

## prints {"mode":"beautify"}: code

```
- a

+ b

1) c

1. d
```
