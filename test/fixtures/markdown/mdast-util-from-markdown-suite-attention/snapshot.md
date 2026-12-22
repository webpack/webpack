## tokenizes: tokens

```
enter:paragraph[0,28] enter:chunk-text[0,27] enter:emphasis[0,3] enter:attention-sequence[0,1] exit:attention-sequence[0,1] enter:chunk-text[1,2] enter:data[1,2] exit:data[1,2] exit:chunk-text[1,2] enter:attention-sequence[2,3] exit:attention-sequence[2,3] exit:emphasis[0,3] enter:data[3,4] exit:data[3,4] enter:strong[4,9] enter:attention-sequence[4,6] exit:attention-sequence[4,6] enter:chunk-text[6,7] enter:data[6,7] exit:data[6,7] exit:chunk-text[6,7] enter:attention-sequence[7,9] exit:attention-sequence[7,9] exit:strong[4,9] enter:data[9,10] exit:data[9,10] enter:emphasis[10,17] enter:attention-sequence[10,11] exit:attention-sequence[10,11] enter:chunk-text[11,16] enter:strong[11,16] enter:attention-sequence[11,13] exit:attention-sequence[11,13] enter:chunk-text[13,14] enter:data[13,14] exit:data[13,14] exit:chunk-text[13,14] enter:attention-sequence[14,16] exit:attention-sequence[14,16] exit:strong[11,16] exit:chunk-text[11,16] enter:attention-sequence[16,17] exit:attention-sequence[16,17] exit:emphasis[10,17] enter:data[17,18] exit:data[17,18] enter:strong[18,27] enter:attention-sequence[18,20] exit:attention-sequence[18,20] enter:chunk-text[20,25] enter:strong[20,25] enter:attention-sequence[20,22] exit:attention-sequence[20,22] enter:chunk-text[22,23] enter:data[22,23] exit:data[22,23] exit:chunk-text[22,23] enter:attention-sequence[23,25] exit:attention-sequence[23,25] exit:strong[20,25] exit:chunk-text[20,25] enter:attention-sequence[25,27] exit:attention-sequence[25,27] exit:strong[18,27] exit:chunk-text[0,27] exit:paragraph[0,28] enter:line-ending-blank[28,29] exit:line-ending-blank[28,29] enter:paragraph[29,39] enter:chunk-text[29,38] enter:emphasis[29,38] enter:attention-sequence[29,30] exit:attention-sequence[29,30] enter:chunk-text[30,37] enter:emphasis[30,33] enter:attention-sequence[30,31] exit:attention-sequence[30,31] enter:chunk-text[31,32] enter:data[31,32] exit:data[31,32] exit:chunk-text[31,32] enter:attention-sequence[32,33] exit:attention-sequence[32,33] exit:emphasis[30,33] enter:data[33,34] exit:data[33,34] enter:emphasis[34,37] enter:attention-sequence[34,35] exit:attention-sequence[34,35] enter:chunk-text[35,36] enter:data[35,36] exit:data[35,36] exit:chunk-text[35,36] enter:attention-sequence[36,37] exit:attention-sequence[36,37] exit:emphasis[34,37] exit:chunk-text[30,37] enter:attention-sequence[37,38] exit:attention-sequence[37,38] exit:emphasis[29,38] exit:chunk-text[29,38] exit:paragraph[29,39] enter:line-ending-blank[39,40] exit:line-ending-blank[39,40] enter:paragraph[40,46] enter:chunk-text[40,45] enter:emphasis[40,45] enter:attention-sequence[40,41] exit:attention-sequence[40,41] enter:chunk-text[41,44] enter:data[41,44] exit:data[41,44] exit:chunk-text[41,44] enter:attention-sequence[44,45] exit:attention-sequence[44,45] exit:emphasis[40,45] exit:chunk-text[40,45] exit:paragraph[40,46] enter:line-ending-blank[46,47] exit:line-ending-blank[46,47] enter:paragraph[47,55] enter:chunk-text[47,54] enter:strong[47,54] enter:attention-sequence[47,49] exit:attention-sequence[47,49] enter:chunk-text[49,52] enter:data[49,52] exit:data[49,52] exit:chunk-text[49,52] enter:attention-sequence[52,54] exit:attention-sequence[52,54] exit:strong[47,54] exit:chunk-text[47,54] exit:paragraph[47,55] enter:line-ending-blank[55,56] exit:line-ending-blank[55,56] enter:paragraph[56,62] enter:chunk-text[56,61] enter:data[56,58] exit:data[56,58] enter:emphasis[58,61] enter:attention-sequence[58,59] exit:attention-sequence[58,59] enter:chunk-text[59,60] enter:data[59,60] exit:data[59,60] exit:chunk-text[59,60] enter:attention-sequence[60,61] exit:attention-sequence[60,61] exit:emphasis[58,61] exit:chunk-text[56,61] exit:paragraph[56,62] enter:line-ending-blank[62,63] exit:line-ending-blank[62,63] enter:paragraph[63,70] enter:chunk-text[63,69] enter:data[63,66] exit:data[63,66] enter:emphasis[66,69] enter:attention-sequence[66,67] exit:attention-sequence[66,67] enter:chunk-text[67,68] enter:data[67,68] exit:data[67,68] exit:chunk-text[67,68] enter:attention-sequence[68,69] exit:attention-sequence[68,69] exit:emphasis[66,69] exit:chunk-text[63,69] exit:paragraph[63,70] enter:line-ending-blank[70,71] exit:line-ending-blank[70,71] enter:paragraph[71,78] enter:chunk-text[71,77] enter:data[71,72] exit:data[71,72] enter:strong[72,77] enter:attention-sequence[72,74] exit:attention-sequence[72,74] enter:chunk-text[74,75] enter:data[74,75] exit:data[74,75] exit:chunk-text[74,75] enter:attention-sequence[75,77] exit:attention-sequence[75,77] exit:strong[72,77] exit:chunk-text[71,77] exit:paragraph[71,78] enter:line-ending-blank[78,79] exit:line-ending-blank[78,79] enter:paragraph[79,87] enter:chunk-text[79,86] enter:data[79,81] exit:data[79,81] enter:strong[81,86] enter:attention-sequence[81,83] exit:attention-sequence[81,83] enter:chunk-text[83,84] enter:data[83,84] exit:data[83,84] exit:chunk-text[83,84] enter:attention-sequence[84,86] exit:attention-sequence[84,86] exit:strong[81,86] exit:chunk-text[79,86] exit:paragraph[79,87] end=87
```

## parses: tree

```
Root[0,87]
  children[0]: Paragraph[0,28]
    children[0]: Emphasis[0,3]
      children: Text[1,2] value="a"
    children[1]: Text[3,4] value="\n"
    children[2]: Strong[4,9]
      children: Text[6,7] value="b"
    children[3]: Text[9,10] value="\n"
    children[4]: Emphasis[10,17]
      children: Strong[11,16]
        children: Text[13,14] value="c"
    children[5]: Text[17,18] value="\n"
    children[6]: Strong[18,27]
      children: Strong[20,25]
        children: Text[22,23] value="d"
  children[1]: Paragraph[29,39]
    children: Emphasis[29,38]
      children[0]: Emphasis[30,33]
        children: Text[31,32] value="e"
      children[1]: Text[33,34] value="\n"
      children[2]: Emphasis[34,37]
        children: Text[35,36] value="f"
  children[2]: Paragraph[40,46]
    children: Emphasis[40,45]
      children[0]: Text[41,42] value="g"
      children[1]: Text[42,43] value="\n"
      children[2]: Text[43,44] value="h"
  children[3]: Paragraph[47,55]
    children: Strong[47,54]
      children[0]: Text[49,50] value="i"
      children[1]: Text[50,51] value="\n"
      children[2]: Text[51,52] value="j"
  children[4]: Paragraph[56,62]
    children[0]: Text[56,58] value="**"
    children[1]: Emphasis[58,61]
      children: Text[59,60] value="k"
  children[5]: Paragraph[63,70]
    children[0]: Text[63,66] value="***"
    children[1]: Emphasis[66,69]
      children: Text[67,68] value="l"
  children[6]: Paragraph[71,78]
    children[0]: Text[71,72] value="*"
    children[1]: Strong[72,77]
      children: Text[74,75] value="m"
  children[7]: Paragraph[79,87]
    children[0]: Text[79,81] value="**"
    children[1]: Strong[81,86]
      children: Text[83,84] value="m"
```

## prints {"mode":"beautify"}: code

```
*a*
**b**
***c***
****d****

**e*
*f**

*g
h*

**i
j**

***k*

\*\*\**l*

***m**

****m**
```

## prints {"mode":"copy"}: code

```
*a*
**b**
***c***
****d****

**e*
*f**

*g
h*

**i
j**

***k*

****l*

***m**

****m**

```
