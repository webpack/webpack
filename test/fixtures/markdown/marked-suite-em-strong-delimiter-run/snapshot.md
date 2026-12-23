## tokenizes: tokens

```
enter:paragraph[0,7] enter:chunk-text[0,6] enter:data[0,2] exit:data[0,2] enter:emphasis[2,6] enter:attention-sequence[2,3] exit:attention-sequence[2,3] enter:chunk-text[3,5] enter:data[3,5] exit:data[3,5] exit:chunk-text[3,5] enter:attention-sequence[5,6] exit:attention-sequence[5,6] exit:emphasis[2,6] exit:chunk-text[0,6] exit:paragraph[0,7] enter:line-ending-blank[7,8] exit:line-ending-blank[7,8] enter:paragraph[8,15] enter:chunk-text[8,14] enter:data[8,9] exit:data[8,9] enter:emphasis[9,14] enter:attention-sequence[9,10] exit:attention-sequence[9,10] enter:chunk-text[10,13] enter:data[10,13] exit:data[10,13] exit:chunk-text[10,13] enter:attention-sequence[13,14] exit:attention-sequence[13,14] exit:emphasis[9,14] exit:chunk-text[8,14] exit:paragraph[8,15] enter:line-ending-blank[15,16] exit:line-ending-blank[15,16] enter:paragraph[16,29] enter:chunk-text[16,28] enter:data[16,22] exit:data[16,22] enter:emphasis[22,28] enter:attention-sequence[22,23] exit:attention-sequence[22,23] enter:chunk-text[23,27] enter:data[23,27] exit:data[23,27] exit:chunk-text[23,27] enter:attention-sequence[27,28] exit:attention-sequence[27,28] exit:emphasis[22,28] exit:chunk-text[16,28] exit:paragraph[16,29] enter:line-ending-blank[29,30] exit:line-ending-blank[29,30] enter:paragraph[30,36] enter:chunk-text[30,35] enter:data[30,35] exit:data[30,35] exit:chunk-text[30,35] exit:paragraph[30,36] enter:line-ending-blank[36,37] exit:line-ending-blank[36,37] enter:paragraph[37,47] enter:chunk-text[37,46] enter:data[37,46] exit:data[37,46] exit:chunk-text[37,46] exit:paragraph[37,47] enter:line-ending-blank[47,48] exit:line-ending-blank[47,48] enter:paragraph[48,54] enter:chunk-text[48,53] enter:data[48,53] exit:data[48,53] exit:chunk-text[48,53] exit:paragraph[48,54] enter:line-ending-blank[54,55] exit:line-ending-blank[54,55] enter:paragraph[55,63] enter:chunk-text[55,62] enter:data[55,57] exit:data[55,57] enter:emphasis[57,61] enter:attention-sequence[57,58] exit:attention-sequence[57,58] enter:chunk-text[58,60] enter:data[58,60] exit:data[58,60] exit:chunk-text[58,60] enter:attention-sequence[60,61] exit:attention-sequence[60,61] exit:emphasis[57,61] enter:data[61,62] exit:data[61,62] exit:chunk-text[55,62] exit:paragraph[55,63] end=63
```

## parses: tree

```
Root[0,63]
  children[0]: Paragraph[0,7]
    children[0]: Text[0,2] value="**"
    children[1]: Emphasis[2,6]
      children: Text[3,5] value=".a"
  children[1]: Paragraph[8,15]
    children[0]: Text[8,9] value="*"
    children[1]: Emphasis[9,14]
      children: Text[10,13] value="(a)"
  children[2]: Paragraph[16,29]
    children[0]: Text[16,22] value="foo **"
    children[1]: Emphasis[22,28]
      children: Text[23,27] value="!bar"
  children[3]: Paragraph[30,36]
    children: Text[30,35] value="a*b**"
  children[4]: Paragraph[37,47]
    children: Text[37,46] value="x a*b** y"
  children[5]: Paragraph[48,54]
    children: Text[48,53] value="__(_*"
  children[6]: Paragraph[55,63]
    children[0]: Text[55,57] value="a_"
    children[1]: Emphasis[57,61]
      children: Text[58,60] value="a_"
    children[2]: Text[61,62] value="*"
```

## prints {"mode":"beautify"}: code

```
***.a*

**(a)*

foo ***!bar*

a*b**

x a*b** y

__(_*

a_*a_**
```

## prints {"mode":"copy"}: code

```
***.a*

**(a)*

foo ***!bar*

a*b**

x a*b** y

__(_*

a_*a_**

```
