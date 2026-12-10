## tokenizes: tokens

```
enter:thematic-break[0,4] exit:thematic-break[0,4] enter:line-ending-blank[4,5] exit:line-ending-blank[4,5] enter:list-unordered[5,17] enter:list-item[5,11] enter:list-item-prefix[5,6] enter:list-item-marker[5,6] exit:list-item-marker[5,6] exit:list-item-prefix[5,6] enter:chunk-text[7,10] enter:data[7,10] exit:data[7,10] exit:chunk-text[7,10] exit:list-item[5,11] enter:list-item[11,17] enter:list-item-prefix[11,12] enter:list-item-marker[11,12] exit:list-item-marker[11,12] exit:list-item-prefix[11,12] enter:chunk-text[13,16] enter:data[13,16] exit:data[13,16] exit:chunk-text[13,16] exit:list-item[11,17] exit:list-unordered[5,17] enter:line-ending-blank[17,18] exit:line-ending-blank[17,18] enter:list-ordered[18,37] enter:list-item[18,27] enter:list-item-prefix[18,20] enter:list-item-value[18,19] exit:list-item-value[18,19] enter:list-item-marker[19,20] exit:list-item-marker[19,20] exit:list-item-prefix[18,20] enter:chunk-text[21,26] enter:data[21,26] exit:data[21,26] exit:chunk-text[21,26] exit:list-item[18,27] enter:list-item[27,37] enter:list-item-prefix[27,29] enter:list-item-value[27,28] exit:list-item-value[27,28] enter:list-item-marker[28,29] exit:list-item-marker[28,29] exit:list-item-prefix[27,29] enter:chunk-text[30,36] enter:data[30,36] exit:data[30,36] exit:chunk-text[30,36] exit:list-item[27,37] exit:list-ordered[18,37] end=37
```

## parses: tree

```
Root[0,37]
  children[0]: ThematicBreak[0,4]
  children[1]: List[5,17]
    children[0]: ListItem[5,11]
      children: Paragraph[7,11]
        children: Text[7,10] value="one"
    children[1]: ListItem[11,17]
      children: Paragraph[13,17]
        children: Text[13,16] value="two"
  children[2]: List[18,37] value=1 ordered
    children[0]: ListItem[18,27]
      children: Paragraph[21,27]
        children: Text[21,26] value="first"
    children[1]: ListItem[27,37]
      children: Paragraph[30,37]
        children: Text[30,36] value="second"
```

## prints {"mode":"minify"}: code

```
---

- one
- two

1. first
2. second
```

## prints {"mode":"beautify"}: code

```
---

- one
- two

1. first
2. second
```
