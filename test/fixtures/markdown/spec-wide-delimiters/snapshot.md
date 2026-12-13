## tokenizes: tokens

```
enter:paragraph[0,10] enter:chunk-text[0,9] enter:strong[0,9] enter:attention-sequence[0,2] exit:attention-sequence[0,2] enter:chunk-text[2,7] enter:strong[2,7] enter:attention-sequence[2,4] exit:attention-sequence[2,4] enter:chunk-text[4,5] enter:data[4,5] exit:data[4,5] exit:chunk-text[4,5] enter:attention-sequence[5,7] exit:attention-sequence[5,7] exit:strong[2,7] exit:chunk-text[2,7] enter:attention-sequence[7,9] exit:attention-sequence[7,9] exit:strong[0,9] exit:chunk-text[0,9] exit:paragraph[0,10] enter:line-ending-blank[10,11] exit:line-ending-blank[10,11] enter:paragraph[11,23] enter:chunk-text[11,22] enter:emphasis[11,22] enter:attention-sequence[11,12] exit:attention-sequence[11,12] enter:chunk-text[12,21] enter:strong[12,21] enter:attention-sequence[12,14] exit:attention-sequence[12,14] enter:chunk-text[14,19] enter:strong[14,19] enter:attention-sequence[14,16] exit:attention-sequence[14,16] enter:chunk-text[16,17] enter:data[16,17] exit:data[16,17] exit:chunk-text[16,17] enter:attention-sequence[17,19] exit:attention-sequence[17,19] exit:strong[14,19] exit:chunk-text[14,19] enter:attention-sequence[19,21] exit:attention-sequence[19,21] exit:strong[12,21] exit:chunk-text[12,21] enter:attention-sequence[21,22] exit:attention-sequence[21,22] exit:emphasis[11,22] exit:chunk-text[11,22] exit:paragraph[11,23] enter:line-ending-blank[23,24] exit:line-ending-blank[23,24] enter:paragraph[24,34] enter:chunk-text[24,33] enter:strong[24,33] enter:attention-sequence[24,26] exit:attention-sequence[24,26] enter:chunk-text[26,31] enter:strong[26,31] enter:attention-sequence[26,28] exit:attention-sequence[26,28] enter:chunk-text[28,29] enter:data[28,29] exit:data[28,29] exit:chunk-text[28,29] enter:attention-sequence[29,31] exit:attention-sequence[29,31] exit:strong[26,31] exit:chunk-text[26,31] enter:attention-sequence[31,33] exit:attention-sequence[31,33] exit:strong[24,33] exit:chunk-text[24,33] exit:paragraph[24,34] end=34
```

## parses: tree

```
Root[0,34]
  children[0]: Paragraph[0,10]
    children: Strong[0,9]
      children: Strong[2,7]
        children: Text[4,5] value="a"
  children[1]: Paragraph[11,23]
    children: Emphasis[11,22]
      children: Strong[12,21]
        children: Strong[14,19]
          children: Text[16,17] value="a"
  children[2]: Paragraph[24,34]
    children: Strong[24,33] underscore
      children: Strong[26,31] underscore
        children: Text[28,29] value="a"
```

## prints {"mode":"beautify"}: code

```
****a****

*****a*****

____a____
```

## prints {"mode":"copy"}: code

```
****a****

*****a*****

____a____

```
