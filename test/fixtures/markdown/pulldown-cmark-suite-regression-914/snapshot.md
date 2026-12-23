## tokenizes: tokens

```
enter:paragraph[0,66] enter:chunk-text[0,65] enter:emphasis[0,32] enter:attention-sequence[0,1] exit:attention-sequence[0,1] enter:chunk-text[1,31] enter:data[1,3] exit:data[1,3] enter:strong[3,29] enter:attention-sequence[3,5] exit:attention-sequence[3,5] enter:chunk-text[5,27] enter:data[5,27] exit:data[5,27] exit:chunk-text[5,27] enter:attention-sequence[27,29] exit:attention-sequence[27,29] exit:strong[3,29] enter:data[29,31] exit:data[29,31] exit:chunk-text[1,31] enter:attention-sequence[31,32] exit:attention-sequence[31,32] exit:emphasis[0,32] enter:data[32,35] exit:data[32,35] enter:emphasis[35,63] enter:attention-sequence[35,36] exit:attention-sequence[35,36] enter:chunk-text[36,62] enter:strong[36,62] enter:attention-sequence[36,38] exit:attention-sequence[36,38] enter:chunk-text[38,60] enter:data[38,60] exit:data[38,60] exit:chunk-text[38,60] enter:attention-sequence[60,62] exit:attention-sequence[60,62] exit:strong[36,62] exit:chunk-text[36,62] enter:attention-sequence[62,63] exit:attention-sequence[62,63] exit:emphasis[35,63] enter:data[63,65] exit:data[63,65] exit:chunk-text[0,65] exit:paragraph[0,66] end=66
```

## parses: tree

```
Root[0,66]
  children: Paragraph[0,66]
    children[0]: Emphasis[0,32]
      children[0]: Text[1,3] value="~~"
      children[1]: Strong[3,29] underscore
        children: Text[5,27] value="emphasis strike strong"
      children[2]: Text[29,31] value="~~"
    children[1]: Text[32,35] value=" ~~"
    children[2]: Emphasis[35,63]
      children: Strong[36,62] underscore
        children: Text[38,60] value="strike emphasis strong"
    children[3]: Text[63,65] value="~~"
```

## prints {"mode":"beautify"}: code

```
*~~__emphasis strike strong__~~* ~~*__strike emphasis strong__*~~
```

## prints {"mode":"copy"}: code

```
*~~__emphasis strike strong__~~* ~~*__strike emphasis strong__*~~

```
