## tokenizes: tokens

```
enter:paragraph[0,7] enter:chunk-text[0,6] enter:data[0,2] exit:data[0,2] enter:emphasis[2,6] enter:attention-sequence[2,3] exit:attention-sequence[2,3] enter:chunk-text[3,5] enter:data[3,5] exit:data[3,5] exit:chunk-text[3,5] enter:attention-sequence[5,6] exit:attention-sequence[5,6] exit:emphasis[2,6] exit:chunk-text[0,6] exit:paragraph[0,7] enter:line-ending-blank[7,8] exit:line-ending-blank[7,8] enter:paragraph[8,14] enter:chunk-text[8,13] enter:data[8,9] exit:data[8,9] enter:emphasis[9,13] enter:attention-sequence[9,10] exit:attention-sequence[9,10] enter:chunk-text[10,12] enter:data[10,12] exit:data[10,12] exit:chunk-text[10,12] enter:attention-sequence[12,13] exit:attention-sequence[12,13] exit:emphasis[9,13] exit:chunk-text[8,13] exit:paragraph[8,14] enter:line-ending-blank[14,15] exit:line-ending-blank[14,15] enter:paragraph[15,22] enter:chunk-text[15,21] enter:emphasis[15,19] enter:attention-sequence[15,16] exit:attention-sequence[15,16] enter:chunk-text[16,18] enter:data[16,18] exit:data[16,18] exit:chunk-text[16,18] enter:attention-sequence[18,19] exit:attention-sequence[18,19] exit:emphasis[15,19] enter:data[19,21] exit:data[19,21] exit:chunk-text[15,21] exit:paragraph[15,22] enter:line-ending-blank[22,23] exit:line-ending-blank[22,23] enter:paragraph[23,29] enter:chunk-text[23,28] enter:emphasis[23,27] enter:attention-sequence[23,24] exit:attention-sequence[23,24] enter:chunk-text[24,26] enter:data[24,26] exit:data[24,26] exit:chunk-text[24,26] enter:attention-sequence[26,27] exit:attention-sequence[26,27] exit:emphasis[23,27] enter:data[27,28] exit:data[27,28] exit:chunk-text[23,28] exit:paragraph[23,29] enter:line-ending-blank[29,30] exit:line-ending-blank[29,30] enter:paragraph[30,37] enter:chunk-text[30,36] enter:data[30,32] exit:data[30,32] enter:emphasis[32,36] enter:attention-sequence[32,33] exit:attention-sequence[32,33] enter:chunk-text[33,35] enter:data[33,35] exit:data[33,35] exit:chunk-text[33,35] enter:attention-sequence[35,36] exit:attention-sequence[35,36] exit:emphasis[32,36] exit:chunk-text[30,36] exit:paragraph[30,37] enter:line-ending-blank[37,38] exit:line-ending-blank[37,38] enter:paragraph[38,45] enter:chunk-text[38,44] enter:emphasis[38,42] enter:attention-sequence[38,39] exit:attention-sequence[38,39] enter:chunk-text[39,41] enter:data[39,41] exit:data[39,41] exit:chunk-text[39,41] enter:attention-sequence[41,42] exit:attention-sequence[41,42] exit:emphasis[38,42] enter:data[42,44] exit:data[42,44] exit:chunk-text[38,44] exit:paragraph[38,45] enter:line-ending-blank[45,46] exit:line-ending-blank[45,46] enter:paragraph[46,53] enter:chunk-text[46,52] enter:data[46,52] exit:data[46,52] exit:chunk-text[46,52] exit:paragraph[46,53] enter:line-ending-blank[53,54] exit:line-ending-blank[53,54] enter:paragraph[54,61] enter:chunk-text[54,60] enter:data[54,60] exit:data[54,60] exit:chunk-text[54,60] exit:paragraph[54,61] end=61
```

## parses: tree

```
Root[0,61]
  children[0]: Paragraph[0,7]
    children[0]: Text[0,2] value="😀"
    children[1]: Emphasis[2,6]
      children: Text[3,5] value=".x"
  children[1]: Paragraph[8,14]
    children[0]: Text[8,9] value="©"
    children[1]: Emphasis[9,13]
      children: Text[10,12] value=".x"
  children[2]: Paragraph[15,22]
    children[0]: Emphasis[15,19]
      children: Text[16,18] value="x."
    children[1]: Text[19,21] value="😀"
  children[3]: Paragraph[23,29]
    children[0]: Emphasis[23,27]
      children: Text[24,26] value="x."
    children[1]: Text[27,28] value="©"
  children[4]: Paragraph[30,37]
    children[0]: Text[30,32] value="𞥞"
    children[1]: Emphasis[32,36]
      children: Text[33,35] value=".x"
  children[5]: Paragraph[38,45]
    children[0]: Emphasis[38,42]
      children: Text[39,41] value="x."
    children[1]: Text[42,44] value="𞥞"
  children[6]: Paragraph[46,53]
    children: Text[46,52] value="𐐀*.x*"
  children[7]: Paragraph[54,61]
    children: Text[54,60] value="*x.*𐐀"
```

## prints {"mode":"beautify"}: code

```
😀*.x*

©*.x*

*x.*😀

*x.*©

𞥞*.x*

*x.*𞥞

𐐀*.x*

*x.*𐐀
```

## prints {"mode":"copy"}: code

```
😀*.x*

©*.x*

*x.*😀

*x.*©

𞥞*.x*

*x.*𞥞

𐐀*.x*

*x.*𐐀

```
