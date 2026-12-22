## tokenizes: tokens

```
enter:paragraph[0,8] enter:chunk-text[0,7] enter:data[0,2] exit:data[0,2] enter:strong[2,7] enter:attention-sequence[2,4] exit:attention-sequence[2,4] enter:chunk-text[4,5] enter:data[4,5] exit:data[4,5] exit:chunk-text[4,5] enter:attention-sequence[5,7] exit:attention-sequence[5,7] exit:strong[2,7] exit:chunk-text[0,7] exit:paragraph[0,8] enter:line-ending-blank[8,9] exit:line-ending-blank[8,9] enter:paragraph[9,18] enter:chunk-text[9,17] enter:emphasis[9,17] enter:attention-sequence[9,10] exit:attention-sequence[9,10] enter:chunk-text[10,16] enter:data[10,11] exit:data[10,11] enter:strong[11,16] enter:attention-sequence[11,13] exit:attention-sequence[11,13] enter:chunk-text[13,14] enter:data[13,14] exit:data[13,14] exit:chunk-text[13,14] enter:attention-sequence[14,16] exit:attention-sequence[14,16] exit:strong[11,16] exit:chunk-text[10,16] enter:attention-sequence[16,17] exit:attention-sequence[16,17] exit:emphasis[9,17] exit:chunk-text[9,17] exit:paragraph[9,18] enter:line-ending-blank[18,19] exit:line-ending-blank[18,19] enter:paragraph[19,26] enter:chunk-text[19,25] enter:emphasis[19,25] enter:attention-sequence[19,20] exit:attention-sequence[19,20] enter:chunk-text[20,24] enter:data[20,24] exit:data[20,24] exit:chunk-text[20,24] enter:attention-sequence[24,25] exit:attention-sequence[24,25] exit:emphasis[19,25] exit:chunk-text[19,25] exit:paragraph[19,26] enter:line-ending-blank[26,27] exit:line-ending-blank[26,27] enter:paragraph[27,37] enter:chunk-text[27,37] enter:emphasis[27,37] enter:attention-sequence[27,28] exit:attention-sequence[27,28] enter:chunk-text[28,36] enter:data[28,29] exit:data[28,29] enter:strong[29,34] enter:attention-sequence[29,31] exit:attention-sequence[29,31] enter:chunk-text[31,32] enter:data[31,32] exit:data[31,32] exit:chunk-text[31,32] enter:attention-sequence[32,34] exit:attention-sequence[32,34] exit:strong[29,34] enter:data[34,36] exit:data[34,36] exit:chunk-text[28,36] enter:attention-sequence[36,37] exit:attention-sequence[36,37] exit:emphasis[27,37] exit:chunk-text[27,37] exit:paragraph[27,37] end=37
```

## parses: tree

```
Root[0,37]
  children[0]: Paragraph[0,8]
    children[0]: Text[0,2] value="*a"
    children[1]: Strong[2,7]
      children: Text[4,5] value="b"
  children[1]: Paragraph[9,18]
    children: Emphasis[9,17]
      children[0]: Text[10,11] value="a"
      children[1]: Strong[11,16]
        children: Text[13,14] value="b"
  children[2]: Paragraph[19,26]
    children: Emphasis[19,25]
      children: Text[20,24] value="a**b"
  children[3]: Paragraph[27,37]
    children: Emphasis[27,37]
      children[0]: Text[28,29] value="a"
      children[1]: Strong[29,34]
        children: Text[31,32] value="b"
      children[2]: Text[34,36] value=" c"
```

## prints {"mode":"beautify"}: code

```
*a**b**

*a**b***

*a**b*

*a**b** c*
```
