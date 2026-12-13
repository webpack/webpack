## tokenizes: tokens

```
enter:list-unordered[0,37] enter:list-item[0,4] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[2,3] enter:data[2,3] exit:data[2,3] exit:chunk-text[2,3] exit:list-item[0,4] enter:list-item[4,9] enter:list-item-prefix[5,6] enter:list-item-marker[5,6] exit:list-item-marker[5,6] exit:list-item-prefix[5,6] enter:chunk-text[7,8] enter:data[7,8] exit:data[7,8] exit:chunk-text[7,8] exit:list-item[4,9] enter:list-item[9,15] enter:list-item-prefix[11,12] enter:list-item-marker[11,12] exit:list-item-marker[11,12] exit:list-item-prefix[11,12] enter:chunk-text[13,14] enter:data[13,14] exit:data[13,14] exit:chunk-text[13,14] exit:list-item[9,15] enter:list-item[15,22] enter:list-item-prefix[18,19] enter:list-item-marker[18,19] exit:list-item-marker[18,19] exit:list-item-prefix[18,19] enter:chunk-text[20,21] enter:data[20,21] exit:data[20,21] exit:chunk-text[20,21] exit:list-item[15,22] enter:list-item[22,28] enter:list-item-prefix[24,25] enter:list-item-marker[24,25] exit:list-item-marker[24,25] exit:list-item-prefix[24,25] enter:chunk-text[26,27] enter:data[26,27] exit:data[26,27] exit:chunk-text[26,27] exit:list-item[22,28] enter:list-item[28,33] enter:list-item-prefix[29,30] enter:list-item-marker[29,30] exit:list-item-marker[29,30] exit:list-item-prefix[29,30] enter:chunk-text[31,32] enter:data[31,32] exit:data[31,32] exit:chunk-text[31,32] exit:list-item[28,33] enter:list-item[33,37] enter:list-item-prefix[33,34] enter:list-item-marker[33,34] exit:list-item-marker[33,34] exit:list-item-prefix[33,34] enter:chunk-text[35,36] enter:data[35,36] exit:data[35,36] exit:chunk-text[35,36] exit:list-item[33,37] exit:list-unordered[0,37] end=37
```

## parses: tree

```
Root[0,37]
  children: List[0,37]
    children[0]: ListItem[0,4]
      children: Paragraph[2,4]
        children: Text[2,3] value="a"
    children[1]: ListItem[4,9]
      children: Paragraph[7,9]
        children: Text[7,8] value="b"
    children[2]: ListItem[9,15]
      children: Paragraph[13,15]
        children: Text[13,14] value="c"
    children[3]: ListItem[15,22]
      children: Paragraph[20,22]
        children: Text[20,21] value="d"
    children[4]: ListItem[22,28]
      children: Paragraph[26,28]
        children: Text[26,27] value="e"
    children[5]: ListItem[28,33]
      children: Paragraph[31,33]
        children: Text[31,32] value="f"
    children[6]: ListItem[33,37]
      children: Paragraph[35,37]
        children: Text[35,36] value="g"
```

## prints {"mode":"beautify"}: code

```
- a
- b
- c
- d
- e
- f
- g
```

## prints {"mode":"copy"}: code

```
- a
 - b
  - c
   - d
  - e
 - f
- g

```
