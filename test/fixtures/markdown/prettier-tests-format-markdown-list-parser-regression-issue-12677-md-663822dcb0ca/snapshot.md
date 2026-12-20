## tokenizes: tokens

```
enter:paragraph[0,18] enter:chunk-text[0,17] enter:data[0,4] exit:data[0,4] enter:strong[4,17] enter:attention-sequence[4,6] exit:attention-sequence[4,6] enter:chunk-text[6,15] enter:data[6,15] exit:data[6,15] exit:chunk-text[6,15] enter:attention-sequence[15,17] exit:attention-sequence[15,17] exit:strong[4,17] exit:chunk-text[0,17] exit:paragraph[0,18] enter:line-ending-blank[18,19] exit:line-ending-blank[18,19] enter:list-unordered[19,45] enter:list-item[19,27] enter:list-item-prefix[19,20] enter:list-item-marker[19,20] exit:list-item-marker[19,20] exit:list-item-prefix[19,20] enter:chunk-text[21,26] enter:data[21,26] exit:data[21,26] exit:chunk-text[21,26] exit:list-item[19,27] enter:list-item[27,36] enter:list-item-prefix[27,28] enter:list-item-marker[27,28] exit:list-item-marker[27,28] exit:list-item-prefix[27,28] enter:chunk-text[29,35] enter:data[29,35] exit:data[29,35] exit:chunk-text[29,35] exit:list-item[27,36] enter:list-item[36,45] enter:list-item-prefix[36,37] enter:list-item-marker[36,37] exit:list-item-marker[36,37] exit:list-item-prefix[36,37] enter:chunk-text[38,44] enter:data[38,44] exit:data[38,44] exit:chunk-text[38,44] exit:list-item[36,45] exit:list-unordered[19,45] enter:line-ending-blank[45,46] exit:line-ending-blank[45,46] enter:paragraph[46,64] enter:chunk-text[46,63] enter:data[46,50] exit:data[46,50] enter:strong[50,63] enter:attention-sequence[50,52] exit:attention-sequence[50,52] enter:chunk-text[52,61] enter:data[52,61] exit:data[52,61] exit:chunk-text[52,61] enter:attention-sequence[61,63] exit:attention-sequence[61,63] exit:strong[50,63] exit:chunk-text[46,63] exit:paragraph[46,64] enter:line-ending-blank[64,65] exit:line-ending-blank[64,65] enter:paragraph[65,95] enter:chunk-text[65,94] enter:data[65,94] exit:data[65,94] exit:chunk-text[65,94] exit:paragraph[65,95] end=95
```

## parses: tree

```
Root[0,95]
  children[0]: Paragraph[0,18]
    children[0]: Text[0,4] value="5.1 "
    children[1]: Strong[4,17]
      children: Text[6,15] value="Section 1"
  children[1]: List[19,45]
    children[0]: ListItem[19,27]
      children: Paragraph[21,27]
        children: Text[21,26] value="apple"
    children[1]: ListItem[27,36]
      children: Paragraph[29,36]
        children: Text[29,35] value="banana"
    children[2]: ListItem[36,45]
      children: Paragraph[38,45]
        children: Text[38,44] value="cherry"
  children[2]: Paragraph[46,64]
    children[0]: Text[46,50] value="5.2 "
    children[1]: Strong[50,63]
      children: Text[52,61] value="Section 2"
  children[3]: Paragraph[65,95]
    children: Text[65,94] value="Why is this section indented?"
```

## prints {"mode":"beautify"}: code

```
5.1 **Section 1**

- apple
- banana
- cherry

5.2 **Section 2**

Why is this section indented?
```

## prints {"mode":"copy"}: code

```
5.1 **Section 1**

- apple
- banana
- cherry

5.2 **Section 2**

Why is this section indented?

```
