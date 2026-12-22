## tokenizes: tokens

```
enter:paragraph[0,8] enter:chunk-text[0,7] enter:strong[0,7] enter:attention-sequence[0,2] exit:attention-sequence[0,2] enter:chunk-text[2,5] enter:data[2,5] exit:data[2,5] exit:chunk-text[2,5] enter:attention-sequence[5,7] exit:attention-sequence[5,7] exit:strong[0,7] exit:chunk-text[0,7] exit:paragraph[0,8] enter:line-ending-blank[8,9] exit:line-ending-blank[8,9] enter:paragraph[9,17] enter:chunk-text[9,16] enter:strong[9,16] enter:attention-sequence[9,11] exit:attention-sequence[9,11] enter:chunk-text[11,14] enter:data[11,14] exit:data[11,14] exit:chunk-text[11,14] enter:attention-sequence[14,16] exit:attention-sequence[14,16] exit:strong[9,16] exit:chunk-text[9,16] exit:paragraph[9,17] enter:line-ending-blank[17,18] exit:line-ending-blank[17,18] enter:paragraph[18,26] enter:chunk-text[18,25] enter:strong[18,25] enter:attention-sequence[18,20] exit:attention-sequence[18,20] enter:chunk-text[20,23] enter:data[20,23] exit:data[20,23] exit:chunk-text[20,23] enter:attention-sequence[23,25] exit:attention-sequence[23,25] exit:strong[18,25] exit:chunk-text[18,25] exit:paragraph[18,26] enter:line-ending-blank[26,27] exit:line-ending-blank[26,27] enter:thematic-break[27,31] exit:thematic-break[27,31] enter:line-ending-blank[31,32] exit:line-ending-blank[31,32] enter:paragraph[32,40] enter:chunk-text[32,39] enter:emphasis[32,38] enter:attention-sequence[32,33] exit:attention-sequence[32,33] enter:chunk-text[33,37] enter:emphasis[33,37] enter:attention-sequence[33,34] exit:attention-sequence[33,34] enter:chunk-text[34,36] enter:data[34,36] exit:data[34,36] exit:chunk-text[34,36] enter:attention-sequence[36,37] exit:attention-sequence[36,37] exit:emphasis[33,37] exit:chunk-text[33,37] enter:attention-sequence[37,38] exit:attention-sequence[37,38] exit:emphasis[32,38] enter:data[38,39] exit:data[38,39] exit:chunk-text[32,39] exit:paragraph[32,40] enter:line-ending-blank[40,41] exit:line-ending-blank[40,41] enter:paragraph[41,49] enter:chunk-text[41,48] enter:emphasis[41,47] enter:attention-sequence[41,42] exit:attention-sequence[41,42] enter:chunk-text[42,46] enter:emphasis[42,46] enter:attention-sequence[42,43] exit:attention-sequence[42,43] enter:chunk-text[43,45] enter:data[43,45] exit:data[43,45] exit:chunk-text[43,45] enter:attention-sequence[45,46] exit:attention-sequence[45,46] exit:emphasis[42,46] exit:chunk-text[42,46] enter:attention-sequence[46,47] exit:attention-sequence[46,47] exit:emphasis[41,47] enter:data[47,48] exit:data[47,48] exit:chunk-text[41,48] exit:paragraph[41,49] enter:line-ending-blank[49,50] exit:line-ending-blank[49,50] enter:paragraph[50,58] enter:chunk-text[50,57] enter:emphasis[50,56] enter:attention-sequence[50,51] exit:attention-sequence[50,51] enter:chunk-text[51,55] enter:data[51,55] exit:data[51,55] exit:chunk-text[51,55] enter:attention-sequence[55,56] exit:attention-sequence[55,56] exit:emphasis[50,56] enter:data[56,57] exit:data[56,57] exit:chunk-text[50,57] exit:paragraph[50,58] enter:line-ending-blank[58,59] exit:line-ending-blank[58,59] enter:paragraph[59,67] enter:chunk-text[59,66] enter:emphasis[59,65] enter:attention-sequence[59,60] exit:attention-sequence[59,60] enter:chunk-text[60,64] enter:data[60,64] exit:data[60,64] exit:chunk-text[60,64] enter:attention-sequence[64,65] exit:attention-sequence[64,65] exit:emphasis[59,65] enter:data[65,66] exit:data[65,66] exit:chunk-text[59,66] exit:paragraph[59,67] end=67
```

## parses: tree

```
Root[0,67]
  children[0]: Paragraph[0,8]
    children: Strong[0,7] underscore
      children: Text[2,5] value="!_!"
  children[1]: Paragraph[9,17]
    children: Strong[9,16] underscore
      children: Text[11,14] value="!x!"
  children[2]: Paragraph[18,26]
    children: Strong[18,25]
      children: Text[20,23] value="!*!"
  children[3]: ThematicBreak[27,31]
  children[4]: Paragraph[32,40]
    children[0]: Emphasis[32,38] underscore
      children: Emphasis[33,37]
        children: Text[34,36] value="__"
    children[1]: Text[38,39] value="*"
  children[5]: Paragraph[41,49]
    children[0]: Emphasis[41,47] underscore
      children: Emphasis[42,46]
        children: Text[43,45] value="xx"
    children[1]: Text[47,48] value="*"
  children[6]: Paragraph[50,58]
    children[0]: Emphasis[50,56] underscore
      children: Text[51,55] value="*__-"
    children[1]: Text[56,57] value="-"
  children[7]: Paragraph[59,67]
    children[0]: Emphasis[59,65] underscore
      children: Text[60,64] value="*xx-"
    children[1]: Text[65,66] value="-"
```

## prints {"mode":"beautify"}: code

```
__!_!__

__!x!__

**!*!**

***

_*__*_*

_*xx*_*

_*__-_\-

_*xx-_\-
```

## prints {"mode":"copy"}: code

```
__!_!__

__!x!__

**!*!**

---

_*__*_*

_*xx*_*

_*__-_-

_*xx-_-

```
