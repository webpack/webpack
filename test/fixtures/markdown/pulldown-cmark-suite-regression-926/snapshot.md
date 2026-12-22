## tokenizes: tokens

```
enter:paragraph[0,62] enter:chunk-text[0,61] enter:emphasis[0,28] enter:attention-sequence[0,1] exit:attention-sequence[0,1] enter:chunk-text[1,27] enter:data[1,3] exit:data[1,3] enter:code-text[3,25] enter:code-text-sequence[3,4] exit:code-text-sequence[3,4] enter:code-text-data[4,24] exit:code-text-data[4,24] enter:code-text-sequence[24,25] exit:code-text-sequence[24,25] exit:code-text[3,25] enter:data[25,27] exit:data[25,27] exit:chunk-text[1,27] enter:attention-sequence[27,28] exit:attention-sequence[27,28] exit:emphasis[0,28] enter:data[28,31] exit:data[28,31] enter:emphasis[31,59] enter:attention-sequence[31,32] exit:attention-sequence[31,32] enter:chunk-text[32,58] enter:strong[32,58] enter:attention-sequence[32,34] exit:attention-sequence[32,34] enter:chunk-text[34,56] enter:data[34,56] exit:data[34,56] exit:chunk-text[34,56] enter:attention-sequence[56,58] exit:attention-sequence[56,58] exit:strong[32,58] exit:chunk-text[32,58] enter:attention-sequence[58,59] exit:attention-sequence[58,59] exit:emphasis[31,59] enter:data[59,61] exit:data[59,61] exit:chunk-text[0,61] exit:paragraph[0,62] end=62
```

## parses: tree

```
Root[0,62]
  children: Paragraph[0,62]
    children[0]: Emphasis[0,28]
      children[0]: Text[1,3] value="~~"
      children[1]: InlineCode[3,25] value="emphasis strike code"
      children[2]: Text[25,27] value="~~"
    children[1]: Text[28,31] value=" ~~"
    children[2]: Emphasis[31,59]
      children: Strong[32,58] underscore
        children: Text[34,56] value="strike emphasis strong"
    children[3]: Text[59,61] value="~~"
```

## prints {"mode":"beautify"}: code

```
*~~`emphasis strike code`~~* ~~*__strike emphasis strong__*~~
```

## prints {"mode":"copy"}: code

```
*~~`emphasis strike code`~~* ~~*__strike emphasis strong__*~~

```
