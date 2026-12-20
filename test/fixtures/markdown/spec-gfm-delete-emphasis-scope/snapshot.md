## tokenizes: tokens

```
enter:paragraph[0,12] enter:chunk-text[0,11] enter:data[0,2] exit:data[0,2] enter:emphasis[2,5] enter:attention-sequence[2,3] exit:attention-sequence[2,3] enter:chunk-text[3,4] enter:data[3,4] exit:data[3,4] exit:chunk-text[3,4] enter:attention-sequence[4,5] exit:attention-sequence[4,5] exit:emphasis[2,5] enter:data[5,8] exit:data[5,8] enter:emphasis[8,11] enter:attention-sequence[8,9] exit:attention-sequence[8,9] enter:chunk-text[9,10] enter:data[9,10] exit:data[9,10] exit:chunk-text[9,10] enter:attention-sequence[10,11] exit:attention-sequence[10,11] exit:emphasis[8,11] exit:chunk-text[0,11] exit:paragraph[0,12] enter:line-ending-blank[12,13] exit:line-ending-blank[12,13] enter:paragraph[13,25] enter:chunk-text[13,24] enter:data[13,15] exit:data[13,15] enter:emphasis[15,18] enter:attention-sequence[15,16] exit:attention-sequence[15,16] enter:chunk-text[16,17] enter:data[16,17] exit:data[16,17] exit:chunk-text[16,17] enter:attention-sequence[17,18] exit:attention-sequence[17,18] exit:emphasis[15,18] enter:data[18,21] exit:data[18,21] enter:emphasis[21,24] enter:attention-sequence[21,22] exit:attention-sequence[21,22] enter:chunk-text[22,23] enter:data[22,23] exit:data[22,23] exit:chunk-text[22,23] enter:attention-sequence[23,24] exit:attention-sequence[23,24] exit:emphasis[21,24] exit:chunk-text[13,24] exit:paragraph[13,25] enter:line-ending-blank[25,26] exit:line-ending-blank[25,26] enter:paragraph[26,36] enter:chunk-text[26,35] enter:data[26,32] exit:data[26,32] enter:emphasis[32,35] enter:attention-sequence[32,33] exit:attention-sequence[32,33] enter:chunk-text[33,34] enter:data[33,34] exit:data[33,34] exit:chunk-text[33,34] enter:attention-sequence[34,35] exit:attention-sequence[34,35] exit:emphasis[32,35] exit:chunk-text[26,35] exit:paragraph[26,36] enter:line-ending-blank[36,37] exit:line-ending-blank[36,37] enter:paragraph[37,47] enter:chunk-text[37,46] enter:emphasis[37,44] enter:attention-sequence[37,38] exit:attention-sequence[37,38] enter:chunk-text[38,43] enter:data[38,43] exit:data[38,43] exit:chunk-text[38,43] enter:attention-sequence[43,44] exit:attention-sequence[43,44] exit:emphasis[37,44] enter:data[44,46] exit:data[44,46] exit:chunk-text[37,46] exit:paragraph[37,47] enter:line-ending-blank[47,48] exit:line-ending-blank[47,48] enter:paragraph[48,58] enter:chunk-text[48,57] enter:emphasis[48,57] enter:attention-sequence[48,49] exit:attention-sequence[48,49] enter:chunk-text[49,56] enter:data[49,56] exit:data[49,56] exit:chunk-text[49,56] enter:attention-sequence[56,57] exit:attention-sequence[56,57] exit:emphasis[48,57] exit:chunk-text[48,57] exit:paragraph[48,58] enter:line-ending-blank[58,59] exit:line-ending-blank[58,59] enter:paragraph[59,71] enter:chunk-text[59,70] enter:emphasis[59,66] enter:attention-sequence[59,60] exit:attention-sequence[59,60] enter:chunk-text[60,65] enter:data[60,65] exit:data[60,65] exit:chunk-text[60,65] enter:attention-sequence[65,66] exit:attention-sequence[65,66] exit:emphasis[59,66] enter:data[66,70] exit:data[66,70] exit:chunk-text[59,70] exit:paragraph[59,71] enter:line-ending-blank[71,72] exit:line-ending-blank[71,72] enter:paragraph[72,83] enter:chunk-text[72,82] enter:data[72,74] exit:data[72,74] enter:emphasis[74,80] enter:attention-sequence[74,75] exit:attention-sequence[74,75] enter:chunk-text[75,79] enter:data[75,79] exit:data[75,79] exit:chunk-text[75,79] enter:attention-sequence[79,80] exit:attention-sequence[79,80] exit:emphasis[74,80] enter:data[80,82] exit:data[80,82] exit:chunk-text[72,82] exit:paragraph[72,83] enter:line-ending-blank[83,84] exit:line-ending-blank[83,84] enter:paragraph[84,99] enter:chunk-text[84,98] enter:data[84,89] exit:data[84,89] enter:emphasis[89,96] enter:attention-sequence[89,90] exit:attention-sequence[89,90] enter:chunk-text[90,95] enter:data[90,95] exit:data[90,95] exit:chunk-text[90,95] enter:attention-sequence[95,96] exit:attention-sequence[95,96] exit:emphasis[89,96] enter:data[96,98] exit:data[96,98] exit:chunk-text[84,98] exit:paragraph[84,99] enter:line-ending-blank[99,100] exit:line-ending-blank[99,100] enter:paragraph[100,115] enter:chunk-text[100,114] enter:data[100,105] exit:data[100,105] enter:emphasis[105,114] enter:attention-sequence[105,106] exit:attention-sequence[105,106] enter:chunk-text[106,113] enter:data[106,113] exit:data[106,113] exit:chunk-text[106,113] enter:attention-sequence[113,114] exit:attention-sequence[113,114] exit:emphasis[105,114] exit:chunk-text[100,114] exit:paragraph[100,115] end=115
```

## parses: tree

```
Root[0,115]
  children[0]: Paragraph[0,12]
    children[0]: Text[0,2] value="~~"
    children[1]: Emphasis[2,5]
      children: Text[3,4] value="a"
    children[2]: Text[5,8] value="~~ "
    children[3]: Emphasis[8,11]
      children: Text[9,10] value="b"
  children[1]: Paragraph[13,25]
    children[0]: Text[13,15] value="~~"
    children[1]: Emphasis[15,18] underscore
      children: Text[16,17] value="a"
    children[2]: Text[18,21] value="~~ "
    children[3]: Emphasis[21,24] underscore
      children: Text[22,23] value="b"
  children[2]: Paragraph[26,36]
    children[0]: Text[26,32] value="~~a~~ "
    children[1]: Emphasis[32,35]
      children: Text[33,34] value="b"
  children[3]: Paragraph[37,47]
    children[0]: Emphasis[37,44]
      children: Text[38,43] value="a ~~b"
    children[1]: Text[44,46] value="~~"
  children[4]: Paragraph[48,58]
    children: Emphasis[48,57]
      children: Text[49,56] value="~~a~~ b"
  children[5]: Paragraph[59,71]
    children[0]: Emphasis[59,66]
      children: Text[60,65] value="a ~~b"
    children[1]: Text[66,70] value=" c~~"
  children[6]: Paragraph[72,83]
    children[0]: Text[72,74] value="~~"
    children[1]: Emphasis[74,80]
      children: Text[75,79] value="a~~b"
    children[2]: Text[80,82] value="c*"
  children[7]: Paragraph[84,99]
    children[0]: Text[84,89] value="a* ~~"
    children[1]: Emphasis[89,96]
      children: Text[90,95] value="b~~ c"
    children[2]: Text[96,98] value="d*"
  children[8]: Paragraph[100,115]
    children[0]: Text[100,105] value="a_ ~~"
    children[1]: Emphasis[105,114] underscore
      children: Text[106,113] value="b~~ c_d"
```

## prints {"mode":"beautify"}: code

```
~~*a*~~ *b*

~~_a_~~ _b_

~~a~~ *b*

*a ~~b*~~

*~~a~~ b*

*a ~~b* c~~

~~*a~~b*c*

a* ~~*b~~ c*d*

a_ ~~_b~~ c_d_
```

## prints {"mode":"copy"}: code

```
~~*a*~~ *b*

~~_a_~~ _b_

~~a~~ *b*

*a ~~b*~~

*~~a~~ b*

*a ~~b* c~~

~~*a~~b*c*

a* ~~*b~~ c*d*

a_ ~~_b~~ c_d_

```
