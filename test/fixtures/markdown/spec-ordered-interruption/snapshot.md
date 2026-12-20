## tokenizes: tokens

```
enter:paragraph[0,2] enter:chunk-text[0,1] enter:data[0,1] exit:data[0,1] exit:chunk-text[0,1] exit:paragraph[0,2] enter:list-ordered[2,7] enter:list-item[2,7] enter:list-item-prefix[2,4] enter:list-item-value[2,3] exit:list-item-value[2,3] enter:list-item-marker[3,4] exit:list-item-marker[3,4] exit:list-item-prefix[2,4] enter:chunk-text[5,6] enter:data[5,6] exit:data[5,6] exit:chunk-text[5,6] exit:list-item[2,7] exit:list-ordered[2,7] enter:line-ending-blank[7,8] exit:line-ending-blank[7,8] enter:paragraph[8,10] enter:chunk-text[8,9] enter:data[8,9] exit:data[8,9] exit:chunk-text[8,9] exit:paragraph[8,10] enter:list-ordered[10,15] enter:list-item[10,15] enter:list-item-prefix[10,12] enter:list-item-value[10,11] exit:list-item-value[10,11] enter:list-item-marker[11,12] exit:list-item-marker[11,12] exit:list-item-prefix[10,12] enter:chunk-text[13,14] enter:data[13,14] exit:data[13,14] exit:chunk-text[13,14] exit:list-item[10,15] exit:list-ordered[10,15] enter:line-ending-blank[15,16] exit:line-ending-blank[15,16] enter:paragraph[16,18] enter:chunk-text[16,17] enter:data[16,17] exit:data[16,17] exit:chunk-text[16,17] exit:paragraph[16,18] enter:list-ordered[18,21] enter:list-item[18,21] enter:list-item-prefix[18,20] enter:list-item-value[18,19] exit:list-item-value[18,19] enter:list-item-marker[19,20] exit:list-item-marker[19,20] exit:list-item-prefix[18,20] exit:list-item[18,21] exit:list-ordered[18,21] enter:line-ending-blank[21,22] exit:line-ending-blank[21,22] enter:block-quote[22,26] enter:block-quote-prefix[22,24] exit:block-quote-prefix[22,24] enter:chunk-text[24,25] enter:data[24,25] exit:data[24,25] exit:chunk-text[24,25] exit:block-quote[22,26] enter:list-ordered[26,31] enter:list-item[26,31] enter:list-item-prefix[26,28] enter:list-item-value[26,27] exit:list-item-value[26,27] enter:list-item-marker[27,28] exit:list-item-marker[27,28] exit:list-item-prefix[26,28] enter:chunk-text[29,30] enter:data[29,30] exit:data[29,30] exit:chunk-text[29,30] exit:list-item[26,31] exit:list-ordered[26,31] end=31
```

## parses: tree

```
Root[0,31]
  children[0]: Paragraph[0,7]
    children[0]: Text[0,1] value="a"
    children[1]: Text[1,2] value="\n"
    children[2]: Text[2,6] value="2. b"
  children[1]: Paragraph[8,10]
    children: Text[8,9] value="a"
  children[2]: List[10,15] value=1 ordered
    children: ListItem[10,15]
      children: Paragraph[13,15]
        children: Text[13,14] value="b"
  children[3]: Paragraph[16,21]
    children[0]: Text[16,17] value="a"
    children[1]: Text[17,18] value="\n"
    children[2]: Text[18,20] value="1."
  children[4]: Blockquote[22,26]
    children: Paragraph[24,26]
      children: Text[24,25] value="a"
  children[5]: List[26,31] value=2 ordered
    children: ListItem[26,31]
      children: Paragraph[29,31]
        children: Text[29,30] value="b"
```

## prints {"mode":"beautify"}: code

```
a
2. b

a

1. b

a
1.

> a

2. b
```

## prints {"mode":"copy"}: code

```
a
2. b

a
1. b

a
1.

> a
2. b

```
