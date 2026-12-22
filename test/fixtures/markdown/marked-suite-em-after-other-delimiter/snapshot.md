## tokenizes: tokens

```
enter:paragraph[0,6] enter:chunk-text[0,5] enter:data[0,1] exit:data[0,1] enter:emphasis[1,5] enter:attention-sequence[1,2] exit:attention-sequence[1,2] enter:chunk-text[2,4] enter:data[2,4] exit:data[2,4] exit:chunk-text[2,4] enter:attention-sequence[4,5] exit:attention-sequence[4,5] exit:emphasis[1,5] exit:chunk-text[0,5] exit:paragraph[0,6] enter:line-ending-blank[6,7] exit:line-ending-blank[6,7] enter:paragraph[7,15] enter:chunk-text[7,14] enter:data[7,9] exit:data[7,9] enter:emphasis[9,14] enter:attention-sequence[9,10] exit:attention-sequence[9,10] enter:chunk-text[10,13] enter:data[10,13] exit:data[10,13] exit:chunk-text[10,13] enter:attention-sequence[13,14] exit:attention-sequence[13,14] exit:emphasis[9,14] exit:chunk-text[7,14] exit:paragraph[7,15] enter:line-ending-blank[15,16] exit:line-ending-blank[15,16] enter:paragraph[16,30] enter:chunk-text[16,29] enter:data[16,21] exit:data[16,21] enter:emphasis[21,29] enter:attention-sequence[21,22] exit:attention-sequence[21,22] enter:chunk-text[22,28] enter:data[22,28] exit:data[22,28] exit:chunk-text[22,28] enter:attention-sequence[28,29] exit:attention-sequence[28,29] exit:emphasis[21,29] exit:chunk-text[16,29] exit:paragraph[16,30] enter:line-ending-blank[30,31] exit:line-ending-blank[30,31] enter:paragraph[31,38] enter:chunk-text[31,37] enter:data[31,32] exit:data[31,32] enter:strong[32,37] enter:attention-sequence[32,34] exit:attention-sequence[32,34] enter:chunk-text[34,35] enter:data[34,35] exit:data[34,35] exit:chunk-text[34,35] enter:attention-sequence[35,37] exit:attention-sequence[35,37] exit:strong[32,37] exit:chunk-text[31,37] exit:paragraph[31,38] enter:line-ending-blank[38,39] exit:line-ending-blank[38,39] enter:paragraph[39,44] enter:chunk-text[39,43] enter:data[39,40] exit:data[39,40] enter:emphasis[40,43] enter:attention-sequence[40,41] exit:attention-sequence[40,41] enter:chunk-text[41,42] enter:data[41,42] exit:data[41,42] exit:chunk-text[41,42] enter:attention-sequence[42,43] exit:attention-sequence[42,43] exit:emphasis[40,43] exit:chunk-text[39,43] exit:paragraph[39,44] end=44
```

## parses: tree

```
Root[0,44]
  children[0]: Paragraph[0,6]
    children[0]: Text[0,1] value="*"
    children[1]: Emphasis[1,5] underscore
      children: Text[2,4] value="#a"
  children[1]: Paragraph[7,15]
    children[0]: Text[7,9] value="**"
    children[1]: Emphasis[9,14] underscore
      children: Text[10,13] value="(a)"
  children[2]: Paragraph[16,30]
    children[0]: Text[16,21] value="see *"
    children[1]: Emphasis[21,29] underscore
      children: Text[22,28] value="[link]"
  children[3]: Paragraph[31,38]
    children[0]: Text[31,32] value="*"
    children[1]: Strong[32,37] underscore
      children: Text[34,35] value="#"
  children[4]: Paragraph[39,44]
    children[0]: Text[39,40] value="_"
    children[1]: Emphasis[40,43]
      children: Text[41,42] value="#"
```

## prints {"mode":"beautify"}: code

```
*_#a_

**_(a)_

see *_[link]_

*__#__

_*#*
```

## prints {"mode":"copy"}: code

```
*_#a_

**_(a)_

see *_[link]_

*__#__

_*#*

```
