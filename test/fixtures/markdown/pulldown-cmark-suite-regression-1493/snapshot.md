## tokenizes: tokens

```
enter:paragraph[0,8] enter:chunk-text[0,7] enter:emphasis[0,6] enter:attention-sequence[0,1] exit:attention-sequence[0,1] enter:chunk-text[1,5] enter:emphasis[1,5] enter:attention-sequence[1,2] exit:attention-sequence[1,2] enter:chunk-text[2,4] enter:data[2,4] exit:data[2,4] exit:chunk-text[2,4] enter:attention-sequence[4,5] exit:attention-sequence[4,5] exit:emphasis[1,5] exit:chunk-text[1,5] enter:attention-sequence[5,6] exit:attention-sequence[5,6] exit:emphasis[0,6] enter:data[6,7] exit:data[6,7] exit:chunk-text[0,7] exit:paragraph[0,8] enter:line-ending-blank[8,9] exit:line-ending-blank[8,9] enter:paragraph[9,17] enter:chunk-text[9,16] enter:emphasis[9,15] enter:attention-sequence[9,10] exit:attention-sequence[9,10] enter:chunk-text[10,14] enter:emphasis[10,14] enter:attention-sequence[10,11] exit:attention-sequence[10,11] enter:chunk-text[11,13] enter:data[11,13] exit:data[11,13] exit:chunk-text[11,13] enter:attention-sequence[13,14] exit:attention-sequence[13,14] exit:emphasis[10,14] exit:chunk-text[10,14] enter:attention-sequence[14,15] exit:attention-sequence[14,15] exit:emphasis[9,15] enter:data[15,16] exit:data[15,16] exit:chunk-text[9,16] exit:paragraph[9,17] enter:line-ending-blank[17,18] exit:line-ending-blank[17,18] enter:paragraph[18,26] enter:chunk-text[18,25] enter:emphasis[18,24] enter:attention-sequence[18,19] exit:attention-sequence[18,19] enter:chunk-text[19,23] enter:data[19,23] exit:data[19,23] exit:chunk-text[19,23] enter:attention-sequence[23,24] exit:attention-sequence[23,24] exit:emphasis[18,24] enter:data[24,25] exit:data[24,25] exit:chunk-text[18,25] exit:paragraph[18,26] enter:line-ending-blank[26,27] exit:line-ending-blank[26,27] enter:paragraph[27,35] enter:chunk-text[27,34] enter:emphasis[27,33] enter:attention-sequence[27,28] exit:attention-sequence[27,28] enter:chunk-text[28,32] enter:data[28,32] exit:data[28,32] exit:chunk-text[28,32] enter:attention-sequence[32,33] exit:attention-sequence[32,33] exit:emphasis[27,33] enter:data[33,34] exit:data[33,34] exit:chunk-text[27,34] exit:paragraph[27,35] end=35
```

## parses: tree

```
Root[0,35]
  children[0]: Paragraph[0,8]
    children[0]: Emphasis[0,6] underscore
      children: Emphasis[1,5]
        children: Text[2,4] value="__"
    children[1]: Text[6,7] value="*"
  children[1]: Paragraph[9,17]
    children[0]: Emphasis[9,15] underscore
      children: Emphasis[10,14]
        children: Text[11,13] value="xx"
    children[1]: Text[15,16] value="*"
  children[2]: Paragraph[18,26]
    children[0]: Emphasis[18,24] underscore
      children: Text[19,23] value="*__-"
    children[1]: Text[24,25] value="-"
  children[3]: Paragraph[27,35]
    children[0]: Emphasis[27,33] underscore
      children: Text[28,32] value="*xx-"
    children[1]: Text[33,34] value="-"
```

## prints {"mode":"beautify"}: code

```
_*__*_*

_*xx*_*

_*__-_\-

_*xx-_\-
```

## prints {"mode":"copy"}: code

```
_*__*_*

_*xx*_*

_*__-_-

_*xx-_-

```
