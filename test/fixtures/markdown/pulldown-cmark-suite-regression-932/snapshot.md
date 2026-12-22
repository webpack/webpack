## tokenizes: tokens

```
enter:paragraph[0,69] enter:chunk-text[0,68] enter:emphasis[0,28] enter:attention-sequence[0,1] exit:attention-sequence[0,1] enter:chunk-text[1,27] enter:data[1,3] exit:data[1,3] enter:code-text[3,25] enter:code-text-sequence[3,4] exit:code-text-sequence[3,4] enter:code-text-data[4,24] exit:code-text-data[4,24] enter:code-text-sequence[24,25] exit:code-text-sequence[24,25] exit:code-text[3,25] enter:data[25,27] exit:data[25,27] exit:chunk-text[1,27] enter:attention-sequence[27,28] exit:attention-sequence[27,28] exit:emphasis[0,28] enter:data[28,31] exit:data[28,31] enter:emphasis[31,66] enter:attention-sequence[31,32] exit:attention-sequence[31,32] enter:chunk-text[32,65] enter:strong[32,65] enter:attention-sequence[32,34] exit:attention-sequence[32,34] enter:chunk-text[34,63] enter:code-text[34,63] enter:code-text-sequence[34,35] exit:code-text-sequence[34,35] enter:code-text-data[35,62] exit:code-text-data[35,62] enter:code-text-sequence[62,63] exit:code-text-sequence[62,63] exit:code-text[34,63] exit:chunk-text[34,63] enter:attention-sequence[63,65] exit:attention-sequence[63,65] exit:strong[32,65] exit:chunk-text[32,65] enter:attention-sequence[65,66] exit:attention-sequence[65,66] exit:emphasis[31,66] enter:data[66,68] exit:data[66,68] exit:chunk-text[0,68] exit:paragraph[0,69] end=69
```

## parses: tree

```
Root[0,69]
  children: Paragraph[0,69]
    children[0]: Emphasis[0,28]
      children[0]: Text[1,3] value="~~"
      children[1]: InlineCode[3,25] value="emphasis strike code"
      children[2]: Text[25,27] value="~~"
    children[1]: Text[28,31] value=" ~~"
    children[2]: Emphasis[31,66]
      children: Strong[32,65] underscore
        children: InlineCode[34,63] value="strike emphasis strong code"
    children[3]: Text[66,68] value="~~"
```

## prints {"mode":"beautify"}: code

```
*~~`emphasis strike code`~~* ~~*__`strike emphasis strong code`__*~~
```

## prints {"mode":"copy"}: code

```
*~~`emphasis strike code`~~* ~~*__`strike emphasis strong code`__*~~

```
