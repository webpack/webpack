## tokenizes: tokens

```
enter:paragraph[0,9] enter:chunk-text[0,8] enter:emphasis[0,4] enter:attention-sequence[0,1] exit:attention-sequence[0,1] enter:chunk-text[1,3] enter:data[1,3] exit:data[1,3] exit:chunk-text[1,3] enter:attention-sequence[3,4] exit:attention-sequence[3,4] exit:emphasis[0,4] enter:emphasis[4,8] enter:attention-sequence[4,5] exit:attention-sequence[4,5] enter:chunk-text[5,7] enter:data[5,7] exit:data[5,7] exit:chunk-text[5,7] enter:attention-sequence[7,8] exit:attention-sequence[7,8] exit:emphasis[4,8] exit:chunk-text[0,8] exit:paragraph[0,9] enter:line-ending-blank[9,10] exit:line-ending-blank[9,10] enter:paragraph[10,21] enter:chunk-text[10,20] enter:emphasis[10,14] enter:attention-sequence[10,11] exit:attention-sequence[10,11] enter:chunk-text[11,13] enter:data[11,13] exit:data[11,13] exit:chunk-text[11,13] enter:attention-sequence[13,14] exit:attention-sequence[13,14] exit:emphasis[10,14] enter:strong[14,20] enter:attention-sequence[14,16] exit:attention-sequence[14,16] enter:chunk-text[16,18] enter:data[16,18] exit:data[16,18] exit:chunk-text[16,18] enter:attention-sequence[18,20] exit:attention-sequence[18,20] exit:strong[14,20] exit:chunk-text[10,20] exit:paragraph[10,21] enter:line-ending-blank[21,22] exit:line-ending-blank[21,22] enter:paragraph[22,31] enter:chunk-text[22,30] enter:emphasis[22,26] enter:attention-sequence[22,23] exit:attention-sequence[22,23] enter:chunk-text[23,25] enter:data[23,25] exit:data[23,25] exit:chunk-text[23,25] enter:attention-sequence[25,26] exit:attention-sequence[25,26] exit:emphasis[22,26] enter:emphasis[26,30] enter:attention-sequence[26,27] exit:attention-sequence[26,27] enter:chunk-text[27,29] enter:data[27,29] exit:data[27,29] exit:chunk-text[27,29] enter:attention-sequence[29,30] exit:attention-sequence[29,30] exit:emphasis[26,30] exit:chunk-text[22,30] exit:paragraph[22,31] enter:line-ending-blank[31,32] exit:line-ending-blank[31,32] enter:paragraph[32,43] enter:chunk-text[32,42] enter:emphasis[32,36] enter:attention-sequence[32,33] exit:attention-sequence[32,33] enter:chunk-text[33,35] enter:data[33,35] exit:data[33,35] exit:chunk-text[33,35] enter:attention-sequence[35,36] exit:attention-sequence[35,36] exit:emphasis[32,36] enter:strong[36,42] enter:attention-sequence[36,38] exit:attention-sequence[36,38] enter:chunk-text[38,40] enter:data[38,40] exit:data[38,40] exit:chunk-text[38,40] enter:attention-sequence[40,42] exit:attention-sequence[40,42] exit:strong[36,42] exit:chunk-text[32,42] exit:paragraph[32,43] enter:line-ending-blank[43,44] exit:line-ending-blank[43,44] enter:paragraph[44,55] enter:chunk-text[44,54] enter:strong[44,50] enter:attention-sequence[44,46] exit:attention-sequence[44,46] enter:chunk-text[46,48] enter:data[46,48] exit:data[46,48] exit:chunk-text[46,48] enter:attention-sequence[48,50] exit:attention-sequence[48,50] exit:strong[44,50] enter:emphasis[50,54] enter:attention-sequence[50,51] exit:attention-sequence[50,51] enter:chunk-text[51,53] enter:data[51,53] exit:data[51,53] exit:chunk-text[51,53] enter:attention-sequence[53,54] exit:attention-sequence[53,54] exit:emphasis[50,54] exit:chunk-text[44,54] exit:paragraph[44,55] enter:line-ending-blank[55,56] exit:line-ending-blank[55,56] enter:paragraph[56,69] enter:chunk-text[56,68] enter:strong[56,62] enter:attention-sequence[56,58] exit:attention-sequence[56,58] enter:chunk-text[58,60] enter:data[58,60] exit:data[58,60] exit:chunk-text[58,60] enter:attention-sequence[60,62] exit:attention-sequence[60,62] exit:strong[56,62] enter:strong[62,68] enter:attention-sequence[62,64] exit:attention-sequence[62,64] enter:chunk-text[64,66] enter:data[64,66] exit:data[64,66] exit:chunk-text[64,66] enter:attention-sequence[66,68] exit:attention-sequence[66,68] exit:strong[62,68] exit:chunk-text[56,68] exit:paragraph[56,69] enter:line-ending-blank[69,70] exit:line-ending-blank[69,70] enter:paragraph[70,81] enter:chunk-text[70,80] enter:strong[70,76] enter:attention-sequence[70,72] exit:attention-sequence[70,72] enter:chunk-text[72,74] enter:data[72,74] exit:data[72,74] exit:chunk-text[72,74] enter:attention-sequence[74,76] exit:attention-sequence[74,76] exit:strong[70,76] enter:emphasis[76,80] enter:attention-sequence[76,77] exit:attention-sequence[76,77] enter:chunk-text[77,79] enter:data[77,79] exit:data[77,79] exit:chunk-text[77,79] enter:attention-sequence[79,80] exit:attention-sequence[79,80] exit:emphasis[76,80] exit:chunk-text[70,80] exit:paragraph[70,81] enter:line-ending-blank[81,82] exit:line-ending-blank[81,82] enter:paragraph[82,95] enter:chunk-text[82,94] enter:strong[82,88] enter:attention-sequence[82,84] exit:attention-sequence[82,84] enter:chunk-text[84,86] enter:data[84,86] exit:data[84,86] exit:chunk-text[84,86] enter:attention-sequence[86,88] exit:attention-sequence[86,88] exit:strong[82,88] enter:strong[88,94] enter:attention-sequence[88,90] exit:attention-sequence[88,90] enter:chunk-text[90,92] enter:data[90,92] exit:data[90,92] exit:chunk-text[90,92] enter:attention-sequence[92,94] exit:attention-sequence[92,94] exit:strong[88,94] exit:chunk-text[82,94] exit:paragraph[82,95] end=95
```

## parses: tree

```
Root[0,95]
  children[0]: Paragraph[0,9]
    children[0]: Emphasis[0,4] underscore
      children: Text[1,3] value="te"
    children[1]: Emphasis[4,8]
      children: Text[5,7] value="st"
  children[1]: Paragraph[10,21]
    children[0]: Emphasis[10,14] underscore
      children: Text[11,13] value="te"
    children[1]: Strong[14,20]
      children: Text[16,18] value="st"
  children[2]: Paragraph[22,31]
    children[0]: Emphasis[22,26]
      children: Text[23,25] value="te"
    children[1]: Emphasis[26,30] underscore
      children: Text[27,29] value="st"
  children[3]: Paragraph[32,43]
    children[0]: Emphasis[32,36]
      children: Text[33,35] value="te"
    children[1]: Strong[36,42] underscore
      children: Text[38,40] value="st"
  children[4]: Paragraph[44,55]
    children[0]: Strong[44,50] underscore
      children: Text[46,48] value="te"
    children[1]: Emphasis[50,54]
      children: Text[51,53] value="st"
  children[5]: Paragraph[56,69]
    children[0]: Strong[56,62] underscore
      children: Text[58,60] value="te"
    children[1]: Strong[62,68]
      children: Text[64,66] value="st"
  children[6]: Paragraph[70,81]
    children[0]: Strong[70,76]
      children: Text[72,74] value="te"
    children[1]: Emphasis[76,80] underscore
      children: Text[77,79] value="st"
  children[7]: Paragraph[82,95]
    children[0]: Strong[82,88]
      children: Text[84,86] value="te"
    children[1]: Strong[88,94] underscore
      children: Text[90,92] value="st"
```

## prints {"mode":"beautify"}: code

```
_te_*st*

_te_**st**

*te*_st_

*te*__st__

__te__*st*

__te__**st**

**te**_st_

**te**__st__
```

## prints {"mode":"copy"}: code

```
_te_*st*

_te_**st**

*te*_st_

*te*__st__

__te__*st*

__te__**st**

**te**_st_

**te**__st__

```
