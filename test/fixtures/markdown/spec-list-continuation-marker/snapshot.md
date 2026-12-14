## tokenizes: tokens

```
enter:list-unordered[0,30] enter:list-item[0,4] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[2,3] enter:data[2,3] exit:data[2,3] exit:chunk-text[2,3] exit:list-item[0,4] enter:list-item[4,9] enter:list-item-prefix[5,6] enter:list-item-marker[5,6] exit:list-item-marker[5,6] exit:list-item-prefix[5,6] enter:chunk-text[7,8] enter:data[7,8] exit:data[7,8] exit:chunk-text[7,8] exit:list-item[4,9] enter:list-item[9,15] enter:list-item-prefix[11,12] enter:list-item-marker[11,12] exit:list-item-marker[11,12] exit:list-item-prefix[11,12] enter:chunk-text[13,14] enter:data[13,14] exit:data[13,14] exit:chunk-text[13,14] exit:list-item[9,15] enter:list-item[15,30] enter:list-item-prefix[18,19] enter:list-item-marker[18,19] exit:list-item-marker[18,19] exit:list-item-prefix[18,19] enter:chunk-text[20,21] enter:data[20,21] exit:data[20,21] exit:chunk-text[20,21] enter:chunk-text[26,29] enter:data[26,29] exit:data[26,29] exit:chunk-text[26,29] exit:list-item[15,30] exit:list-unordered[0,30] end=30
```

## parses: tree

```
Root[0,30]
  children: List[0,30]
    children[0]: ListItem[0,4]
      children: Paragraph[2,4]
        children: Text[2,3] value="a"
    children[1]: ListItem[4,9]
      children: Paragraph[7,9]
        children: Text[7,8] value="b"
    children[2]: ListItem[9,15]
      children: Paragraph[13,15]
        children: Text[13,14] value="c"
    children[3]: ListItem[15,30]
      children: Paragraph[20,30]
        children[0]: Text[20,21] value="d"
        children[1]: Text[21,22] value="\n"
        children[2]: Text[26,29] value="- e"
```

## prints {"mode":"beautify"}: code

```
- a
- b
- c
- d
  \- e
```

## prints {"mode":"copy"}: code

```
- a
 - b
  - c
   - d
    - e

```
