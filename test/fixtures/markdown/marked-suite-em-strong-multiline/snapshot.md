## tokenizes: tokens

```
enter:paragraph[0,75] enter:chunk-text[0,74] enter:emphasis[0,24] enter:attention-sequence[0,1] exit:attention-sequence[0,1] enter:chunk-text[1,23] enter:data[1,8] exit:data[1,8] enter:strong[8,16] enter:attention-sequence[8,10] exit:attention-sequence[8,10] enter:chunk-text[10,14] enter:data[10,14] exit:data[10,14] exit:chunk-text[10,14] enter:attention-sequence[14,16] exit:attention-sequence[14,16] exit:strong[8,16] enter:data[16,23] exit:data[16,23] exit:chunk-text[1,23] enter:attention-sequence[23,24] exit:attention-sequence[23,24] exit:emphasis[0,24] enter:data[24,25] exit:data[24,25] enter:emphasis[25,49] enter:attention-sequence[25,26] exit:attention-sequence[25,26] enter:chunk-text[26,48] enter:data[26,33] exit:data[26,33] enter:strong[33,41] enter:attention-sequence[33,35] exit:attention-sequence[33,35] enter:chunk-text[35,39] enter:data[35,39] exit:data[35,39] exit:chunk-text[35,39] enter:attention-sequence[39,41] exit:attention-sequence[39,41] exit:strong[33,41] enter:data[41,48] exit:data[41,48] exit:chunk-text[26,48] enter:attention-sequence[48,49] exit:attention-sequence[48,49] exit:emphasis[25,49] enter:data[49,50] exit:data[49,50] enter:emphasis[50,74] enter:attention-sequence[50,51] exit:attention-sequence[50,51] enter:chunk-text[51,73] enter:data[51,58] exit:data[51,58] enter:strong[58,66] enter:attention-sequence[58,60] exit:attention-sequence[58,60] enter:chunk-text[60,64] enter:data[60,64] exit:data[60,64] exit:chunk-text[60,64] enter:attention-sequence[64,66] exit:attention-sequence[64,66] exit:strong[58,66] enter:data[66,73] exit:data[66,73] exit:chunk-text[51,73] enter:attention-sequence[73,74] exit:attention-sequence[73,74] exit:emphasis[50,74] exit:chunk-text[0,74] exit:paragraph[0,75] end=75
```

## parses: tree

```
Root[0,75]
  children: Paragraph[0,75]
    children[0]: Emphasis[0,24] underscore
      children[0]: Text[1,8] value="italic "
      children[1]: Strong[8,16]
        children: Text[10,14] value="bold"
      children[2]: Text[16,23] value=" italic"
    children[1]: Text[24,25] value="\n"
    children[2]: Emphasis[25,49] underscore
      children[0]: Text[26,33] value="italic "
      children[1]: Strong[33,41]
        children: Text[35,39] value="bold"
      children[2]: Text[41,48] value=" italic"
    children[3]: Text[49,50] value="\n"
    children[4]: Emphasis[50,74] underscore
      children[0]: Text[51,58] value="italic "
      children[1]: Strong[58,66]
        children: Text[60,64] value="bold"
      children[2]: Text[66,73] value=" italic"
```

## prints {"mode":"beautify"}: code

```
_italic **bold** italic_
_italic **bold** italic_
_italic **bold** italic_
```

## prints {"mode":"copy"}: code

```
_italic **bold** italic_
_italic **bold** italic_
_italic **bold** italic_

```
