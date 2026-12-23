## tokenizes: tokens

```
enter:paragraph[0,9] enter:chunk-text[0,8] enter:data[0,1] exit:data[0,1] enter:strong[1,8] enter:attention-sequence[1,3] exit:attention-sequence[1,3] enter:chunk-text[3,6] enter:data[3,6] exit:data[3,6] exit:chunk-text[3,6] enter:attention-sequence[6,8] exit:attention-sequence[6,8] exit:strong[1,8] exit:chunk-text[0,8] exit:paragraph[0,9] enter:line-ending-blank[9,10] exit:line-ending-blank[9,10] enter:paragraph[10,18] enter:chunk-text[10,17] enter:data[10,12] exit:data[10,12] enter:emphasis[12,17] enter:attention-sequence[12,13] exit:attention-sequence[12,13] enter:chunk-text[13,16] enter:data[13,16] exit:data[13,16] exit:chunk-text[13,16] enter:attention-sequence[16,17] exit:attention-sequence[16,17] exit:emphasis[12,17] exit:chunk-text[10,17] exit:paragraph[10,18] enter:line-ending-blank[18,19] exit:line-ending-blank[18,19] enter:paragraph[19,26] enter:chunk-text[19,25] enter:data[19,20] exit:data[19,20] enter:emphasis[20,25] enter:attention-sequence[20,21] exit:attention-sequence[20,21] enter:chunk-text[21,24] enter:data[21,24] exit:data[21,24] exit:chunk-text[21,24] enter:attention-sequence[24,25] exit:attention-sequence[24,25] exit:emphasis[20,25] exit:chunk-text[19,25] exit:paragraph[19,26] enter:line-ending-blank[26,27] exit:line-ending-blank[26,27] enter:paragraph[27,36] enter:chunk-text[27,35] enter:data[27,28] exit:data[27,28] enter:strong[28,35] enter:attention-sequence[28,30] exit:attention-sequence[28,30] enter:chunk-text[30,33] enter:data[30,33] exit:data[30,33] exit:chunk-text[30,33] enter:attention-sequence[33,35] exit:attention-sequence[33,35] exit:strong[28,35] exit:chunk-text[27,35] exit:paragraph[27,36] enter:line-ending-blank[36,37] exit:line-ending-blank[36,37] enter:paragraph[37,45] enter:chunk-text[37,44] enter:data[37,39] exit:data[37,39] enter:emphasis[39,44] enter:attention-sequence[39,40] exit:attention-sequence[39,40] enter:chunk-text[40,43] enter:data[40,43] exit:data[40,43] exit:chunk-text[40,43] enter:attention-sequence[43,44] exit:attention-sequence[43,44] exit:emphasis[39,44] exit:chunk-text[37,44] exit:paragraph[37,45] enter:line-ending-blank[45,46] exit:line-ending-blank[45,46] enter:paragraph[46,53] enter:chunk-text[46,52] enter:data[46,47] exit:data[46,47] enter:emphasis[47,52] enter:attention-sequence[47,48] exit:attention-sequence[47,48] enter:chunk-text[48,51] enter:data[48,51] exit:data[48,51] exit:chunk-text[48,51] enter:attention-sequence[51,52] exit:attention-sequence[51,52] exit:emphasis[47,52] exit:chunk-text[46,52] exit:paragraph[46,53] end=53
```

## parses: tree

```
Root[0,53]
  children[0]: Paragraph[0,9]
    children[0]: Text[0,1] value="*"
    children[1]: Strong[1,8]
      children: Text[3,6] value="foo"
  children[1]: Paragraph[10,18]
    children[0]: Text[10,12] value="**"
    children[1]: Emphasis[12,17]
      children: Text[13,16] value="foo"
  children[2]: Paragraph[19,26]
    children[0]: Text[19,20] value="*"
    children[1]: Emphasis[20,25]
      children: Text[21,24] value="foo"
  children[3]: Paragraph[27,36]
    children[0]: Text[27,28] value="_"
    children[1]: Strong[28,35] underscore
      children: Text[30,33] value="bar"
  children[4]: Paragraph[37,45]
    children[0]: Text[37,39] value="__"
    children[1]: Emphasis[39,44] underscore
      children: Text[40,43] value="bar"
  children[5]: Paragraph[46,53]
    children[0]: Text[46,47] value="_"
    children[1]: Emphasis[47,52] underscore
      children: Text[48,51] value="bar"
```

## prints {"mode":"beautify"}: code

```
***foo**

***foo*

**foo*

___bar__

___bar_

__bar_
```

## prints {"mode":"copy"}: code

```
***foo**

***foo*

**foo*

___bar__

___bar_

__bar_

```
