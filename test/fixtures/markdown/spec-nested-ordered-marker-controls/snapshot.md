## tokenizes: tokens

```
enter:list-unordered[0,50] enter:list-item[0,9] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[2,8] enter:data[2,8] exit:data[2,8] exit:chunk-text[2,8] exit:list-item[0,9] enter:line-ending-blank[9,10] exit:line-ending-blank[9,10] enter:list-item[10,19] enter:list-item-prefix[10,11] enter:list-item-marker[10,11] exit:list-item-marker[10,11] exit:list-item-prefix[10,11] enter:chunk-text[12,18] enter:data[12,18] exit:data[12,18] exit:chunk-text[12,18] exit:list-item[10,19] enter:line-ending-blank[19,20] exit:line-ending-blank[19,20] enter:list-item[20,30] enter:list-item-prefix[20,21] enter:list-item-marker[20,21] exit:list-item-marker[20,21] exit:list-item-prefix[20,21] enter:chunk-text[22,29] enter:data[22,29] exit:data[22,29] exit:chunk-text[22,29] exit:list-item[20,30] enter:line-ending-blank[30,31] exit:line-ending-blank[30,31] enter:list-item[31,40] enter:list-item-prefix[31,32] enter:list-item-marker[31,32] exit:list-item-marker[31,32] exit:list-item-prefix[31,32] enter:chunk-text[33,39] enter:data[33,39] exit:data[33,39] exit:chunk-text[33,39] exit:list-item[31,40] enter:line-ending-blank[40,41] exit:line-ending-blank[40,41] enter:list-item[41,50] enter:list-item-prefix[41,42] enter:list-item-marker[41,42] exit:list-item-marker[41,42] exit:list-item-prefix[41,42] enter:chunk-text[43,49] enter:data[43,49] exit:data[43,49] exit:chunk-text[43,49] exit:list-item[41,50] exit:list-unordered[0,50] enter:line-ending-blank[50,51] exit:line-ending-blank[50,51] enter:list-ordered[51,76] enter:list-item[51,63] enter:list-item-prefix[51,53] enter:list-item-value[51,52] exit:list-item-value[51,52] enter:list-item-marker[52,53] exit:list-item-marker[52,53] exit:list-item-prefix[51,53] enter:chunk-text[54,62] enter:data[54,62] exit:data[54,62] exit:chunk-text[54,62] exit:list-item[51,63] enter:line-ending-blank[63,64] exit:line-ending-blank[63,64] enter:list-item[64,76] enter:list-item-prefix[64,66] enter:list-item-value[64,65] exit:list-item-value[64,65] enter:list-item-marker[65,66] exit:list-item-marker[65,66] exit:list-item-prefix[64,66] enter:chunk-text[67,75] enter:data[67,75] exit:data[67,75] exit:chunk-text[67,75] exit:list-item[64,76] exit:list-ordered[51,76] enter:line-ending-blank[76,77] exit:line-ending-blank[76,77] enter:list-unordered[77,88] enter:list-item[77,88] enter:list-item-prefix[77,78] enter:list-item-marker[77,78] exit:list-item-marker[77,78] exit:list-item-prefix[77,78] enter:list-ordered[81,88] enter:list-item[81,88] enter:list-item-prefix[81,83] enter:list-item-value[81,82] exit:list-item-value[81,82] enter:list-item-marker[82,83] exit:list-item-marker[82,83] exit:list-item-prefix[81,83] enter:chunk-text[84,87] enter:data[84,87] exit:data[84,87] exit:chunk-text[84,87] exit:list-item[81,88] exit:list-ordered[81,88] exit:list-item[77,88] exit:list-unordered[77,88] enter:line-ending-blank[88,89] exit:line-ending-blank[88,89] enter:block-quote[89,100] enter:block-quote-prefix[89,91] exit:block-quote-prefix[89,91] enter:chunk-text[91,99] enter:data[91,99] exit:data[91,99] exit:chunk-text[91,99] exit:block-quote[89,100] enter:line-ending-blank[100,101] exit:line-ending-blank[100,101] enter:list-unordered[101,124] enter:list-item[101,112] enter:list-item-prefix[101,102] enter:list-item-marker[101,102] exit:list-item-marker[101,102] exit:list-item-prefix[101,102] enter:chunk-text[103,111] enter:data[103,111] exit:data[103,111] exit:chunk-text[103,111] exit:list-item[101,112] enter:line-ending-blank[112,113] exit:line-ending-blank[112,113] enter:list-item[113,124] enter:list-item-prefix[113,114] enter:list-item-marker[113,114] exit:list-item-marker[113,114] exit:list-item-prefix[113,114] enter:chunk-text[115,123] enter:data[115,123] exit:data[115,123] exit:chunk-text[115,123] exit:list-item[113,124] exit:list-unordered[101,124] end=124
```

## parses: tree

```
Root[0,124]
  children[0]: List[0,50] spread
    children[0]: ListItem[0,9]
      children: List[2,9] value=2 ordered
        children: ListItem[2,9]
          children: Paragraph[5,9]
            children: Text[5,8] value="foo"
    children[1]: ListItem[10,19]
      children: List[12,19] value=1 ordered
        children: ListItem[12,19]
          children: Paragraph[15,19]
            children: Text[15,18] value="foo"
    children[2]: ListItem[20,30]
      children: List[22,30] value=2 ordered
        children: ListItem[22,30]
          children: Paragraph[26,30]
            children: Text[26,29] value="foo"
    children[3]: ListItem[31,40]
      children: List[33,40] value=0 ordered
        children: ListItem[33,40]
          children: Paragraph[36,40]
            children: Text[36,39] value="foo"
    children[4]: ListItem[41,50]
      children: List[43,50] value=2 ordered
        children: ListItem[43,50]
          children: Paragraph[46,50]
            children: Text[46,49] value="foo"
  children[1]: List[51,76] value=1 ordered spread
    children[0]: ListItem[51,63]
      children: List[54,63]
        children: ListItem[54,63]
          children: List[56,63] value=2 ordered
            children: ListItem[56,63]
              children: Paragraph[59,63]
                children: Text[59,62] value="foo"
    children[1]: ListItem[64,76]
      children: List[67,76]
        children: ListItem[67,76]
          children: List[69,76] value=1 ordered
            children: ListItem[69,76]
              children: Paragraph[72,76]
                children: Text[72,75] value="foo"
  children[2]: List[77,88]
    children: ListItem[77,88]
      children: List[81,88] value=2 ordered
        children: ListItem[81,88]
          children: Paragraph[84,88]
            children: Text[84,87] value="foo"
  children[3]: Blockquote[89,100]
    children: List[91,100]
      children: ListItem[91,100]
        children: List[93,100] value=2 ordered
          children: ListItem[93,100]
            children: Paragraph[96,100]
              children: Text[96,99] value="foo"
  children[4]: List[101,124] spread
    children[0]: ListItem[101,112]
      children: Blockquote[103,112]
        children: List[105,112] value=2 ordered
          children: ListItem[105,112]
            children: Paragraph[108,112]
              children: Text[108,111] value="foo"
    children[1]: ListItem[113,124]
      children: Blockquote[115,124]
        children: List[117,124] value=1 ordered
          children: ListItem[117,124]
            children: Paragraph[120,124]
              children: Text[120,123] value="foo"
```

## prints {"mode":"beautify"}: code

```
- 2. foo

- 1. foo

- 2. foo

- 0. foo

- 2) foo

1. - 2. foo

2. - 1. foo

- 2. foo

> - 2. foo

- > 2. foo

- > 1. foo
```

## prints {"mode":"copy"}: code

```
- 2. foo

- 1. foo

- 02. foo

- 0. foo

- 2) foo

1. - 2. foo

1. - 1. foo

-
  2. foo

> - 2. foo

- > 2. foo

- > 1. foo

```
