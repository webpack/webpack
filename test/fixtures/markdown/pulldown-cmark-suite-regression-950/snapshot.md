## tokenizes: tokens

```
enter:paragraph[0,62] enter:chunk-text[0,61] enter:strong[0,28] enter:attention-sequence[0,2] exit:attention-sequence[0,2] enter:chunk-text[2,26] enter:data[2,4] exit:data[2,4] enter:code-text[4,24] enter:code-text-sequence[4,5] exit:code-text-sequence[4,5] enter:code-text-data[5,23] exit:code-text-data[5,23] enter:code-text-sequence[23,24] exit:code-text-sequence[23,24] exit:code-text[4,24] enter:data[24,26] exit:data[24,26] exit:chunk-text[2,26] enter:attention-sequence[26,28] exit:attention-sequence[26,28] exit:strong[0,28] enter:data[28,31] exit:data[28,31] enter:emphasis[31,59] enter:attention-sequence[31,32] exit:attention-sequence[31,32] enter:chunk-text[32,58] enter:strong[32,58] enter:attention-sequence[32,34] exit:attention-sequence[32,34] enter:chunk-text[34,56] enter:data[34,56] exit:data[34,56] exit:chunk-text[34,56] enter:attention-sequence[56,58] exit:attention-sequence[56,58] exit:strong[32,58] exit:chunk-text[32,58] enter:attention-sequence[58,59] exit:attention-sequence[58,59] exit:emphasis[31,59] enter:data[59,61] exit:data[59,61] exit:chunk-text[0,61] exit:paragraph[0,62] end=62
```

## parses: tree

```
Root[0,62]
  children: Paragraph[0,62]
    children[0]: Strong[0,28]
      children[0]: Text[2,4] value="~~"
      children[1]: InlineCode[4,24] value="strong strike code"
      children[2]: Text[24,26] value="~~"
    children[1]: Text[28,31] value=" ~~"
    children[2]: Emphasis[31,59]
      children: Strong[32,58] underscore
        children: Text[34,56] value="strike emphasis strong"
    children[3]: Text[59,61] value="~~"
```

## prints {"mode":"beautify"}: code

```
**~~`strong strike code`~~** ~~*__strike emphasis strong__*~~
```

## prints {"mode":"copy"}: code

```
**~~`strong strike code`~~** ~~*__strike emphasis strong__*~~

```
