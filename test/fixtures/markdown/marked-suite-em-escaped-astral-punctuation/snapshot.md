## tokenizes: tokens

```
enter:paragraph[0,7] enter:chunk-text[0,6] enter:emphasis[0,3] enter:attention-sequence[0,1] exit:attention-sequence[0,1] enter:chunk-text[1,2] enter:data[1,2] exit:data[1,2] exit:chunk-text[1,2] enter:attention-sequence[2,3] exit:attention-sequence[2,3] exit:emphasis[0,3] enter:data[3,6] exit:data[3,6] exit:chunk-text[0,6] exit:paragraph[0,7] enter:line-ending-blank[7,8] exit:line-ending-blank[7,8] enter:paragraph[8,20] enter:chunk-text[8,19] enter:emphasis[8,11] enter:attention-sequence[8,9] exit:attention-sequence[8,9] enter:chunk-text[9,10] enter:data[9,10] exit:data[9,10] exit:chunk-text[9,10] enter:attention-sequence[10,11] exit:attention-sequence[10,11] exit:emphasis[8,11] enter:data[11,16] exit:data[11,16] enter:emphasis[16,19] enter:attention-sequence[16,17] exit:attention-sequence[16,17] enter:chunk-text[17,18] enter:data[17,18] exit:data[17,18] exit:chunk-text[17,18] enter:attention-sequence[18,19] exit:attention-sequence[18,19] exit:emphasis[16,19] exit:chunk-text[8,19] exit:paragraph[8,20] enter:line-ending-blank[20,21] exit:line-ending-blank[20,21] enter:paragraph[21,31] enter:chunk-text[21,30] enter:data[21,22] exit:data[21,22] enter:emphasis[22,26] enter:attention-sequence[22,23] exit:attention-sequence[22,23] enter:chunk-text[23,25] enter:data[23,25] exit:data[23,25] exit:chunk-text[23,25] enter:attention-sequence[25,26] exit:attention-sequence[25,26] exit:emphasis[22,26] enter:data[26,30] exit:data[26,30] exit:chunk-text[21,30] exit:paragraph[21,31] enter:line-ending-blank[31,32] exit:line-ending-blank[31,32] enter:paragraph[32,43] enter:chunk-text[32,42] enter:emphasis[32,35] enter:attention-sequence[32,33] exit:attention-sequence[32,33] enter:chunk-text[33,34] enter:data[33,34] exit:data[33,34] exit:chunk-text[33,34] enter:attention-sequence[34,35] exit:attention-sequence[34,35] exit:emphasis[32,35] enter:data[35,39] exit:data[35,39] enter:emphasis[39,42] enter:attention-sequence[39,40] exit:attention-sequence[39,40] enter:chunk-text[40,41] enter:data[40,41] exit:data[40,41] exit:chunk-text[40,41] enter:attention-sequence[41,42] exit:attention-sequence[41,42] exit:emphasis[39,42] exit:chunk-text[32,42] exit:paragraph[32,43] enter:line-ending-blank[43,44] exit:line-ending-blank[43,44] enter:paragraph[44,54] enter:chunk-text[44,53] enter:strong[44,49] enter:attention-sequence[44,46] exit:attention-sequence[44,46] enter:chunk-text[46,47] enter:data[46,47] exit:data[46,47] exit:chunk-text[46,47] enter:attention-sequence[47,49] exit:attention-sequence[47,49] exit:strong[44,49] enter:data[49,53] exit:data[49,53] exit:chunk-text[44,53] exit:paragraph[44,54] enter:line-ending-blank[54,55] exit:line-ending-blank[54,55] enter:paragraph[55,64] enter:chunk-text[55,63] enter:data[55,63] exit:data[55,63] exit:chunk-text[55,63] exit:paragraph[55,64] enter:line-ending-blank[64,65] exit:line-ending-blank[64,65] enter:paragraph[65,77] enter:chunk-text[65,76] enter:emphasis[65,76] enter:attention-sequence[65,66] exit:attention-sequence[65,66] enter:chunk-text[66,75] enter:data[66,75] exit:data[66,75] exit:chunk-text[66,75] enter:attention-sequence[75,76] exit:attention-sequence[75,76] exit:emphasis[65,76] exit:chunk-text[65,76] exit:paragraph[65,77] end=77
```

## parses: tree

```
Root[0,77]
  children[0]: Paragraph[0,7]
    children[0]: Emphasis[0,3]
      children: Text[1,2] value="a"
    children[1]: Text[3,6] value="\\🙂"
  children[1]: Paragraph[8,20]
    children[0]: Emphasis[8,11]
      children: Text[9,10] value="a"
    children[1]: Text[11,16] value=" \\🙂 "
    children[2]: Emphasis[16,19]
      children: Text[17,18] value="b"
  children[2]: Paragraph[21,31]
    children[0]: Text[21,22] value="x"
    children[1]: Emphasis[22,26]
      children: Text[23,25] value="ab"
    children[2]: Text[26,30] value="\\🙂y"
  children[3]: Paragraph[32,43]
    children[0]: Emphasis[32,35]
      children: Text[33,34] value="a"
    children[1]: Text[35,39] value="a\\𐄀"
    children[2]: Emphasis[39,42]
      children: Text[40,41] value="b"
  children[4]: Paragraph[44,54]
    children[0]: Strong[44,49] underscore
      children: Text[46,47] value="a"
    children[1]: Text[49,53] value="\\🙂b"
  children[5]: Paragraph[55,64]
    children: Text[55,63] value="~~a~~\\🙂"
  children[6]: Paragraph[65,77]
    children: Emphasis[65,76]
      children: Text[66,75] value="foo\\🙂bar"
```

## prints {"mode":"beautify"}: code

```
*a*\🙂

*a* \🙂 *b*

x*ab*\🙂y

*a*a\𐄀*b*

__a__\🙂b

~~a~~\🙂

*foo\🙂bar*
```

## prints {"mode":"copy"}: code

```
*a*\🙂

*a* \🙂 *b*

x*ab*\🙂y

*a*a\𐄀*b*

__a__\🙂b

~~a~~\🙂

*foo\🙂bar*

```
