## tokenizes: tokens

```
enter:list-ordered[0,12] enter:list-item[0,3] enter:list-item-prefix[0,2] enter:list-item-value[0,1] exit:list-item-value[0,1] enter:list-item-marker[1,2] exit:list-item-marker[1,2] exit:list-item-prefix[0,2] exit:list-item[0,3] enter:line-ending-blank[3,4] exit:line-ending-blank[3,4] enter:list-item[4,12] enter:list-item-prefix[7,9] enter:list-item-value[7,8] exit:list-item-value[7,8] enter:list-item-marker[8,9] exit:list-item-marker[8,9] exit:list-item-prefix[7,9] enter:chunk-text[10,11] enter:data[10,11] exit:data[10,11] exit:chunk-text[10,11] exit:list-item[4,12] exit:list-ordered[0,12] enter:line-ending-blank[12,13] exit:line-ending-blank[12,13] enter:list-unordered[13,22] enter:list-item[13,15] enter:list-item-prefix[13,14] enter:list-item-marker[13,14] exit:list-item-marker[13,14] exit:list-item-prefix[13,14] exit:list-item[13,15] enter:line-ending-blank[15,16] exit:line-ending-blank[15,16] enter:list-item[16,22] enter:list-item-prefix[18,19] enter:list-item-marker[18,19] exit:list-item-marker[18,19] exit:list-item-prefix[18,19] enter:chunk-text[20,21] enter:data[20,21] exit:data[20,21] exit:chunk-text[20,21] exit:list-item[16,22] exit:list-unordered[13,22] end=22
```

## parses: tree

```
Root[0,22]
  children[0]: List[0,12] value=1 ordered spread
    children[0]: ListItem[0,3]
    children[1]: ListItem[4,12]
      children: Paragraph[10,12]
        children: Text[10,11] value="b"
  children[1]: List[13,22] spread
    children[0]: ListItem[13,15]
    children[1]: ListItem[16,22]
      children: Paragraph[20,22]
        children: Text[20,21] value="b"
```

## prints {"mode":"beautify"}: code

```
1. 

2. b

- 

- b
```

## prints {"mode":"copy"}: code

```
1.

   1. b

-

  - b

```
