## tokenizes: tokens

```
enter:paragraph[0,9] enter:chunk-text[0,8] enter:emphasis[0,8] enter:attention-sequence[0,1] exit:attention-sequence[0,1] enter:chunk-text[1,7] enter:strong[1,6] enter:attention-sequence[1,3] exit:attention-sequence[1,3] enter:chunk-text[3,4] enter:data[3,4] exit:data[3,4] exit:chunk-text[3,4] enter:attention-sequence[4,6] exit:attention-sequence[4,6] exit:strong[1,6] enter:data[6,7] exit:data[6,7] exit:chunk-text[1,7] enter:attention-sequence[7,8] exit:attention-sequence[7,8] exit:emphasis[0,8] exit:chunk-text[0,8] exit:paragraph[0,9] enter:line-ending-blank[9,10] exit:line-ending-blank[9,10] enter:paragraph[10,19] enter:chunk-text[10,18] enter:emphasis[10,18] enter:attention-sequence[10,11] exit:attention-sequence[10,11] enter:chunk-text[11,17] enter:data[11,12] exit:data[11,12] enter:strong[12,17] enter:attention-sequence[12,14] exit:attention-sequence[12,14] enter:chunk-text[14,15] enter:data[14,15] exit:data[14,15] exit:chunk-text[14,15] enter:attention-sequence[15,17] exit:attention-sequence[15,17] exit:strong[12,17] exit:chunk-text[11,17] enter:attention-sequence[17,18] exit:attention-sequence[17,18] exit:emphasis[10,18] exit:chunk-text[10,18] exit:paragraph[10,19] enter:line-ending-blank[19,20] exit:line-ending-blank[19,20] enter:paragraph[20,29] enter:chunk-text[20,28] enter:strong[20,28] enter:attention-sequence[20,22] exit:attention-sequence[20,22] enter:chunk-text[22,26] enter:data[22,23] exit:data[22,23] enter:emphasis[23,26] enter:attention-sequence[23,24] exit:attention-sequence[23,24] enter:chunk-text[24,25] enter:data[24,25] exit:data[24,25] exit:chunk-text[24,25] enter:attention-sequence[25,26] exit:attention-sequence[25,26] exit:emphasis[23,26] exit:chunk-text[22,26] enter:attention-sequence[26,28] exit:attention-sequence[26,28] exit:strong[20,28] exit:chunk-text[20,28] exit:paragraph[20,29] end=29
```

## parses: tree

```
Root[0,29]
  children[0]: Paragraph[0,9]
    children: Emphasis[0,8]
      children[0]: Strong[1,6]
        children: Text[3,4] value="a"
      children[1]: Text[6,7] value="b"
  children[1]: Paragraph[10,19]
    children: Emphasis[10,18]
      children[0]: Text[11,12] value="a"
      children[1]: Strong[12,17]
        children: Text[14,15] value="b"
  children[2]: Paragraph[20,29]
    children: Strong[20,28]
      children[0]: Text[22,23] value="a"
      children[1]: Emphasis[23,26]
        children: Text[24,25] value="b"
```

## prints {"mode":"beautify"}: code

```
***a**b*

*a**b***

**a*b***
```

## prints {"mode":"copy"}: code

```
***a**b*

*a**b***

**a*b***

```
