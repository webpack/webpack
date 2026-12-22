## tokenizes: tokens

```
enter:paragraph[0,7] enter:chunk-text[0,6] enter:data[0,2] exit:data[0,2] enter:emphasis[2,5] enter:attention-sequence[2,3] exit:attention-sequence[2,3] enter:chunk-text[3,4] enter:data[3,4] exit:data[3,4] exit:chunk-text[3,4] enter:attention-sequence[4,5] exit:attention-sequence[4,5] exit:emphasis[2,5] enter:data[5,6] exit:data[5,6] exit:chunk-text[0,6] exit:paragraph[0,7] enter:line-ending-blank[7,8] exit:line-ending-blank[7,8] enter:paragraph[8,16] enter:chunk-text[8,15] enter:data[8,9] exit:data[8,9] enter:strong[9,14] enter:attention-sequence[9,11] exit:attention-sequence[9,11] enter:chunk-text[11,12] enter:data[11,12] exit:data[11,12] exit:chunk-text[11,12] enter:attention-sequence[12,14] exit:attention-sequence[12,14] exit:strong[9,14] enter:data[14,15] exit:data[14,15] exit:chunk-text[8,15] exit:paragraph[8,16] enter:line-ending-blank[16,17] exit:line-ending-blank[16,17] enter:paragraph[17,25] enter:chunk-text[17,24] enter:data[17,18] exit:data[17,18] enter:emphasis[18,24] enter:attention-sequence[18,19] exit:attention-sequence[18,19] enter:chunk-text[19,23] enter:emphasis[19,22] enter:attention-sequence[19,20] exit:attention-sequence[19,20] enter:chunk-text[20,21] enter:data[20,21] exit:data[20,21] exit:chunk-text[20,21] enter:attention-sequence[21,22] exit:attention-sequence[21,22] exit:emphasis[19,22] enter:data[22,23] exit:data[22,23] exit:chunk-text[19,23] enter:attention-sequence[23,24] exit:attention-sequence[23,24] exit:emphasis[18,24] exit:chunk-text[17,24] exit:paragraph[17,25] enter:line-ending-blank[25,26] exit:line-ending-blank[25,26] enter:paragraph[26,34] enter:chunk-text[26,33] enter:data[26,29] exit:data[26,29] enter:emphasis[29,32] enter:attention-sequence[29,30] exit:attention-sequence[29,30] enter:chunk-text[30,31] enter:data[30,31] exit:data[30,31] exit:chunk-text[30,31] enter:attention-sequence[31,32] exit:attention-sequence[31,32] exit:emphasis[29,32] enter:data[32,33] exit:data[32,33] exit:chunk-text[26,33] exit:paragraph[26,34] enter:line-ending-blank[34,35] exit:line-ending-blank[34,35] enter:paragraph[35,46] enter:chunk-text[35,45] enter:data[35,38] exit:data[35,38] enter:emphasis[38,43] enter:attention-sequence[38,39] exit:attention-sequence[38,39] enter:chunk-text[39,42] enter:data[39,42] exit:data[39,42] exit:chunk-text[39,42] enter:attention-sequence[42,43] exit:attention-sequence[42,43] exit:emphasis[38,43] enter:data[43,45] exit:data[43,45] exit:chunk-text[35,45] exit:paragraph[35,46] enter:line-ending-blank[46,47] exit:line-ending-blank[46,47] enter:paragraph[47,54] enter:chunk-text[47,53] enter:data[47,50] exit:data[47,50] enter:emphasis[50,53] enter:attention-sequence[50,51] exit:attention-sequence[50,51] enter:chunk-text[51,52] enter:data[51,52] exit:data[51,52] exit:chunk-text[51,52] enter:attention-sequence[52,53] exit:attention-sequence[52,53] exit:emphasis[50,53] exit:chunk-text[47,53] exit:paragraph[47,54] end=54
```

## parses: tree

```
Root[0,54]
  children[0]: Paragraph[0,7]
    children[0]: Text[0,2] value="**"
    children[1]: Emphasis[2,5]
      children: Text[3,4] value="a"
    children[2]: Text[5,6] value="a"
  children[1]: Paragraph[8,16]
    children[0]: Text[8,9] value="*"
    children[1]: Strong[9,14]
      children: Text[11,12] value="a"
    children[2]: Text[14,15] value="a"
  children[2]: Paragraph[17,25]
    children[0]: Text[17,18] value="*"
    children[1]: Emphasis[18,24]
      children[0]: Emphasis[19,22]
        children: Text[20,21] value="a"
      children[1]: Text[22,23] value="a"
  children[3]: Paragraph[26,34]
    children[0]: Text[26,29] value="***"
    children[1]: Emphasis[29,32]
      children: Text[30,31] value="a"
    children[2]: Text[32,33] value="a"
  children[4]: Paragraph[35,46]
    children[0]: Text[35,38] value="-**"
    children[1]: Emphasis[38,43]
      children: Text[39,42] value="[h]"
    children[2]: Text[43,45] value="\"a"
  children[5]: Paragraph[47,54]
    children[0]: Text[47,50] value="**a"
    children[1]: Emphasis[50,53]
      children: Text[51,52] value="a"
```

## prints {"mode":"beautify"}: code

```
***a*a

***a**a

***a*a*

\*\*\**a*a

-***[h]*"a

**a*a*
```

## prints {"mode":"copy"}: code

```
***a*a

***a**a

***a*a*

****a*a

-***[h]*"a

**a*a*

```
