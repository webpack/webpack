## tokenizes: tokens

```
enter:paragraph[0,12] enter:chunk-text[0,11] enter:emphasis[0,6] enter:attention-sequence[0,1] exit:attention-sequence[0,1] enter:chunk-text[1,5] enter:data[1,5] exit:data[1,5] exit:chunk-text[1,5] enter:attention-sequence[5,6] exit:attention-sequence[5,6] exit:emphasis[0,6] enter:data[6,11] exit:data[6,11] exit:chunk-text[0,11] exit:paragraph[0,12] enter:line-ending-blank[12,13] exit:line-ending-blank[12,13] enter:paragraph[13,25] enter:chunk-text[13,24] enter:data[13,18] exit:data[13,18] enter:emphasis[18,24] enter:attention-sequence[18,19] exit:attention-sequence[18,19] enter:chunk-text[19,23] enter:data[19,23] exit:data[19,23] exit:chunk-text[19,23] enter:attention-sequence[23,24] exit:attention-sequence[23,24] exit:emphasis[18,24] exit:chunk-text[13,24] exit:paragraph[13,25] enter:line-ending-blank[25,26] exit:line-ending-blank[25,26] enter:paragraph[26,44] enter:chunk-text[26,43] enter:emphasis[26,32] enter:attention-sequence[26,27] exit:attention-sequence[26,27] enter:chunk-text[27,31] enter:data[27,31] exit:data[27,31] exit:chunk-text[27,31] enter:attention-sequence[31,32] exit:attention-sequence[31,32] exit:emphasis[26,32] enter:data[32,37] exit:data[32,37] enter:emphasis[37,43] enter:attention-sequence[37,38] exit:attention-sequence[37,38] enter:chunk-text[38,42] enter:data[38,42] exit:data[38,42] exit:chunk-text[38,42] enter:attention-sequence[42,43] exit:attention-sequence[42,43] exit:emphasis[37,43] exit:chunk-text[26,43] exit:paragraph[26,44] end=44
```

## parses: tree

```
Root[0,44]
  children[0]: Paragraph[0,12]
    children[0]: Emphasis[0,6]
      children: Text[1,5] value="\"foo"
    children[1]: Text[6,11] value=" bar\""
  children[1]: Paragraph[13,25]
    children[0]: Text[13,18] value="\"foo "
    children[1]: Emphasis[18,24]
      children: Text[19,23] value="bar\""
  children[2]: Paragraph[26,44]
    children[0]: Emphasis[26,32]
      children: Text[27,31] value="\"foo"
    children[1]: Text[32,37] value=" bar "
    children[2]: Emphasis[37,43]
      children: Text[38,42] value="baz\""
```

## prints {"mode":"beautify"}: code

```
*"foo* bar"

"foo *bar"*

*"foo* bar *baz"*
```

## prints {"mode":"copy"}: code

```
*"foo* bar"

"foo *bar"*

*"foo* bar *baz"*

```
