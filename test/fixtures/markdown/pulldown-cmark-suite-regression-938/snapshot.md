## tokenizes: tokens

```
enter:paragraph[0,66] enter:chunk-text[0,65] enter:strong[0,32] enter:attention-sequence[0,2] exit:attention-sequence[0,2] enter:chunk-text[2,30] enter:data[2,4] exit:data[2,4] enter:emphasis[4,28] enter:attention-sequence[4,5] exit:attention-sequence[4,5] enter:chunk-text[5,27] enter:data[5,27] exit:data[5,27] exit:chunk-text[5,27] enter:attention-sequence[27,28] exit:attention-sequence[27,28] exit:emphasis[4,28] enter:data[28,30] exit:data[28,30] exit:chunk-text[2,30] enter:attention-sequence[30,32] exit:attention-sequence[30,32] exit:strong[0,32] enter:data[32,35] exit:data[32,35] enter:emphasis[35,63] enter:attention-sequence[35,36] exit:attention-sequence[35,36] enter:chunk-text[36,62] enter:strong[36,62] enter:attention-sequence[36,38] exit:attention-sequence[36,38] enter:chunk-text[38,60] enter:data[38,60] exit:data[38,60] exit:chunk-text[38,60] enter:attention-sequence[60,62] exit:attention-sequence[60,62] exit:strong[36,62] exit:chunk-text[36,62] enter:attention-sequence[62,63] exit:attention-sequence[62,63] exit:emphasis[35,63] enter:data[63,65] exit:data[63,65] exit:chunk-text[0,65] exit:paragraph[0,66] end=66
```

## parses: tree

```
Root[0,66]
  children: Paragraph[0,66]
    children[0]: Strong[0,32]
      children[0]: Text[2,4] value="~~"
      children[1]: Emphasis[4,28] underscore
        children: Text[5,27] value="strong strike emphasis"
      children[2]: Text[28,30] value="~~"
    children[1]: Text[32,35] value=" ~~"
    children[2]: Emphasis[35,63]
      children: Strong[36,62] underscore
        children: Text[38,60] value="strike emphasis strong"
    children[3]: Text[63,65] value="~~"
```

## prints {"mode":"beautify"}: code

```
**~~_strong strike emphasis_~~** ~~*__strike emphasis strong__*~~
```

## prints {"mode":"copy"}: code

```
**~~_strong strike emphasis_~~** ~~*__strike emphasis strong__*~~

```
