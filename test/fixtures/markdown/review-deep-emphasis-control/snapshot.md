## tokenizes: tokens

```
enter:paragraph[0,35] enter:chunk-text[0,34] enter:strong[0,9] enter:attention-sequence[0,2] exit:attention-sequence[0,2] enter:chunk-text[2,7] enter:strong[2,7] enter:attention-sequence[2,4] exit:attention-sequence[2,4] enter:chunk-text[4,5] enter:data[4,5] exit:data[4,5] exit:chunk-text[4,5] enter:attention-sequence[5,7] exit:attention-sequence[5,7] exit:strong[2,7] exit:chunk-text[2,7] enter:attention-sequence[7,9] exit:attention-sequence[7,9] exit:strong[0,9] enter:data[9,14] exit:data[9,14] enter:emphasis[14,21] enter:attention-sequence[14,15] exit:attention-sequence[14,15] enter:chunk-text[15,20] enter:strong[15,20] enter:attention-sequence[15,17] exit:attention-sequence[15,17] enter:chunk-text[17,18] enter:data[17,18] exit:data[17,18] exit:chunk-text[17,18] enter:attention-sequence[18,20] exit:attention-sequence[18,20] exit:strong[15,20] exit:chunk-text[15,20] enter:attention-sequence[20,21] exit:attention-sequence[20,21] exit:emphasis[14,21] enter:data[21,26] exit:data[21,26] enter:strong[26,33] enter:attention-sequence[26,28] exit:attention-sequence[26,28] enter:chunk-text[28,31] enter:emphasis[28,31] enter:attention-sequence[28,29] exit:attention-sequence[28,29] enter:chunk-text[29,30] enter:data[29,30] exit:data[29,30] exit:chunk-text[29,30] enter:attention-sequence[30,31] exit:attention-sequence[30,31] exit:emphasis[28,31] exit:chunk-text[28,31] enter:attention-sequence[31,33] exit:attention-sequence[31,33] exit:strong[26,33] enter:data[33,34] exit:data[33,34] exit:chunk-text[0,34] exit:paragraph[0,35] end=35
```

## parses: tree

```
Root[0,35]
  children: Paragraph[0,35]
    children[0]: Strong[0,9]
      children: Strong[2,7]
        children: Text[4,5] value="x"
    children[1]: Text[9,14] value=" and "
    children[2]: Emphasis[14,21]
      children: Strong[15,20]
        children: Text[17,18] value="y"
    children[3]: Text[21,26] value=" and "
    children[4]: Strong[26,33] underscore
      children: Emphasis[28,31]
        children: Text[29,30] value="z"
    children[5]: Text[33,34] value="."
```

## prints {"mode":"beautify"}: code

```
****x**** and ***y*** and __*z*__.
```

## prints {"mode":"copy"}: code

```
****x**** and ***y*** and __*z*__.

```
