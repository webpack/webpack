## tokenizes: tokens

```
enter:paragraph[0,69] enter:chunk-text[0,68] enter:strong[0,28] enter:attention-sequence[0,2] exit:attention-sequence[0,2] enter:chunk-text[2,26] enter:data[2,4] exit:data[2,4] enter:code-text[4,24] enter:code-text-sequence[4,5] exit:code-text-sequence[4,5] enter:code-text-data[5,23] exit:code-text-data[5,23] enter:code-text-sequence[23,24] exit:code-text-sequence[23,24] exit:code-text[4,24] enter:data[24,26] exit:data[24,26] exit:chunk-text[2,26] enter:attention-sequence[26,28] exit:attention-sequence[26,28] exit:strong[0,28] enter:data[28,31] exit:data[28,31] enter:emphasis[31,66] enter:attention-sequence[31,32] exit:attention-sequence[31,32] enter:chunk-text[32,65] enter:strong[32,65] enter:attention-sequence[32,34] exit:attention-sequence[32,34] enter:chunk-text[34,63] enter:code-text[34,63] enter:code-text-sequence[34,35] exit:code-text-sequence[34,35] enter:code-text-data[35,62] exit:code-text-data[35,62] enter:code-text-sequence[62,63] exit:code-text-sequence[62,63] exit:code-text[34,63] exit:chunk-text[34,63] enter:attention-sequence[63,65] exit:attention-sequence[63,65] exit:strong[32,65] exit:chunk-text[32,65] enter:attention-sequence[65,66] exit:attention-sequence[65,66] exit:emphasis[31,66] enter:data[66,68] exit:data[66,68] exit:chunk-text[0,68] exit:paragraph[0,69] end=69
```

## parses: tree

```
Root[0,69]
  children: Paragraph[0,69]
    children[0]: Strong[0,28]
      children[0]: Text[2,4] value="~~"
      children[1]: InlineCode[4,24] value="strong strike code"
      children[2]: Text[24,26] value="~~"
    children[1]: Text[28,31] value=" ~~"
    children[2]: Emphasis[31,66]
      children: Strong[32,65] underscore
        children: InlineCode[34,63] value="strike emphasis strong code"
    children[3]: Text[66,68] value="~~"
```

## prints {"mode":"beautify"}: code

```
**~~`strong strike code`~~** ~~*__`strike emphasis strong code`__*~~
```

## prints {"mode":"copy"}: code

```
**~~`strong strike code`~~** ~~*__`strike emphasis strong code`__*~~

```
