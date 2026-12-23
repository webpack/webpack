## tokenizes: tokens

```
enter:paragraph[0,12] enter:chunk-text[0,11] enter:data[0,4] exit:data[0,4] enter:strong[4,11] enter:attention-sequence[4,6] exit:attention-sequence[4,6] enter:chunk-text[6,9] enter:data[6,9] exit:data[6,9] exit:chunk-text[6,9] enter:attention-sequence[9,11] exit:attention-sequence[9,11] exit:strong[4,11] exit:chunk-text[0,11] exit:paragraph[0,12] enter:line-ending-blank[12,13] exit:line-ending-blank[12,13] enter:paragraph[13,25] enter:chunk-text[13,24] enter:data[13,18] exit:data[13,18] enter:strong[18,24] enter:attention-sequence[18,20] exit:attention-sequence[18,20] enter:chunk-text[20,22] enter:data[20,22] exit:data[20,22] exit:chunk-text[20,22] enter:attention-sequence[22,24] exit:attention-sequence[22,24] exit:strong[18,24] exit:chunk-text[13,24] exit:paragraph[13,25] enter:line-ending-blank[25,26] exit:line-ending-blank[25,26] enter:paragraph[26,38] enter:chunk-text[26,37] enter:data[26,30] exit:data[26,30] enter:strong[30,35] enter:attention-sequence[30,32] exit:attention-sequence[30,32] enter:chunk-text[32,33] enter:data[32,33] exit:data[32,33] exit:chunk-text[32,33] enter:attention-sequence[33,35] exit:attention-sequence[33,35] exit:strong[30,35] enter:data[35,37] exit:data[35,37] exit:chunk-text[26,37] exit:paragraph[26,38] enter:line-ending-blank[38,39] exit:line-ending-blank[38,39] enter:paragraph[39,54] enter:chunk-text[39,53] enter:data[39,44] exit:data[39,44] enter:strong[44,52] enter:attention-sequence[44,46] exit:attention-sequence[44,46] enter:chunk-text[46,50] enter:data[46,50] exit:data[46,50] exit:chunk-text[46,50] enter:attention-sequence[50,52] exit:attention-sequence[50,52] exit:strong[44,52] enter:data[52,53] exit:data[52,53] exit:chunk-text[39,53] exit:paragraph[39,54] enter:line-ending-blank[54,55] exit:line-ending-blank[54,55] enter:paragraph[55,69] enter:chunk-text[55,68] enter:data[55,57] exit:data[55,57] enter:strong[57,62] enter:attention-sequence[57,59] exit:attention-sequence[57,59] enter:chunk-text[59,60] enter:data[59,60] exit:data[59,60] exit:chunk-text[59,60] enter:attention-sequence[60,62] exit:attention-sequence[60,62] exit:strong[57,62] enter:data[62,63] exit:data[62,63] enter:strong[63,68] enter:attention-sequence[63,65] exit:attention-sequence[63,65] enter:chunk-text[65,66] enter:data[65,66] exit:data[65,66] exit:chunk-text[65,66] enter:attention-sequence[66,68] exit:attention-sequence[66,68] exit:strong[63,68] exit:chunk-text[55,68] exit:paragraph[55,69] enter:line-ending-blank[69,70] exit:line-ending-blank[69,70] enter:paragraph[70,78] enter:chunk-text[70,77] enter:data[70,72] exit:data[70,72] enter:strong[72,77] enter:attention-sequence[72,74] exit:attention-sequence[72,74] enter:chunk-text[74,75] enter:data[74,75] exit:data[74,75] exit:chunk-text[74,75] enter:attention-sequence[75,77] exit:attention-sequence[75,77] exit:strong[72,77] exit:chunk-text[70,77] exit:paragraph[70,78] end=78
```

## parses: tree

```
Root[0,78]
  children[0]: Paragraph[0,12]
    children[0]: Text[0,4] value="*foo"
    children[1]: Strong[4,11]
      children: Text[6,9] value="bar"
  children[1]: Paragraph[13,25]
    children[0]: Text[13,18] value="*注意这是"
    children[1]: Strong[18,24]
      children: Text[20,22] value="重要"
  children[2]: Paragraph[26,38]
    children[0]: Text[26,30] value="x *y"
    children[1]: Strong[30,35]
      children: Text[32,33] value="z"
    children[2]: Text[35,37] value=" w"
  children[3]: Paragraph[39,54]
    children[0]: Text[39,44] value="*(see"
    children[1]: Strong[44,52]
      children: Text[46,50] value="this"
    children[2]: Text[52,53] value=")"
  children[4]: Paragraph[55,69]
    children[0]: Text[55,57] value="*a"
    children[1]: Strong[57,62]
      children: Text[59,60] value="b"
    children[2]: Text[62,63] value="c"
    children[3]: Strong[63,68]
      children: Text[65,66] value="d"
  children[5]: Paragraph[70,78]
    children[0]: Text[70,72] value="_)"
    children[1]: Strong[72,77] underscore
      children: Text[74,75] value=";"
```

## prints {"mode":"beautify"}: code

```
*foo**bar**

*注意这是**重要**

x *y**z** w

*(see**this**)

*a**b**c**d**

_)__;__
```

## prints {"mode":"copy"}: code

```
*foo**bar**

*注意这是**重要**

x *y**z** w

*(see**this**)

*a**b**c**d**

_)__;__

```
