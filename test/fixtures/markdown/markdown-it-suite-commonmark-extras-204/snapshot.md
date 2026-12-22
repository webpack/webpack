## tokenizes: tokens

```
enter:list-ordered[0,18] enter:list-item[0,18] enter:list-item-prefix[0,2] enter:list-item-value[0,1] exit:list-item-value[0,1] enter:list-item-marker[1,2] exit:list-item-marker[1,2] exit:list-item-prefix[0,2] enter:chunk-text[3,6] enter:data[3,6] exit:data[3,6] exit:chunk-text[3,6] enter:list-ordered[10,18] enter:list-item[10,18] enter:list-item-prefix[11,13] enter:list-item-value[11,12] exit:list-item-value[11,12] enter:list-item-marker[12,13] exit:list-item-marker[12,13] exit:list-item-prefix[11,13] enter:chunk-text[14,17] enter:data[14,17] exit:data[14,17] exit:chunk-text[14,17] exit:list-item[10,18] exit:list-ordered[10,18] exit:list-item[0,18] exit:list-ordered[0,18] enter:line-ending-blank[18,19] exit:line-ending-blank[18,19] enter:thematic-break[19,23] exit:thematic-break[19,23] enter:line-ending-blank[23,24] exit:line-ending-blank[23,24] enter:list-ordered[24,39] enter:list-item[24,39] enter:list-item-prefix[24,26] enter:list-item-value[24,25] exit:list-item-value[24,25] enter:list-item-marker[25,26] exit:list-item-marker[25,26] exit:list-item-prefix[24,26] enter:chunk-text[27,30] enter:data[27,30] exit:data[27,30] exit:chunk-text[27,30] enter:list-ordered[31,39] enter:list-item[31,39] enter:list-item-prefix[32,34] enter:list-item-value[32,33] exit:list-item-value[32,33] enter:list-item-marker[33,34] exit:list-item-marker[33,34] exit:list-item-prefix[32,34] enter:chunk-text[35,38] enter:data[35,38] exit:data[35,38] exit:chunk-text[35,38] exit:list-item[31,39] exit:list-ordered[31,39] exit:list-item[24,39] exit:list-ordered[24,39] end=39
```

## parses: tree

```
Root[0,39]
  children[0]: List[0,18] value=1 ordered
    children: ListItem[0,18]
      children: Paragraph[3,18]
        children[0]: Text[3,6] value="asd"
        children[1]: Text[6,7] value="\n"
        children[2]: Text[11,17] value="2. asd"
  children[1]: ThematicBreak[19,23]
  children[2]: List[24,39] value=1 ordered
    children: ListItem[24,39]
      children: Paragraph[27,39]
        children[0]: Text[27,30] value="asd"
        children[1]: Text[30,31] value="\n"
        children[2]: Text[32,38] value="2. asd"
```

## prints {"mode":"beautify"}: code

```
1. asd
   2. asd

***

1. asd
   2. asd
```

## prints {"mode":"copy"}: code

```
1. asd
    2. asd

---

1. asd
	2. asd

```
