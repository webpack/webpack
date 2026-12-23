## tokenizes: tokens

```
enter:paragraph[0,13] enter:chunk-text[0,12] enter:emphasis[0,12] enter:attention-sequence[0,1] exit:attention-sequence[0,1] enter:chunk-text[1,11] enter:data[1,2] exit:data[1,2] enter:hard-break-trailing[2,5] exit:hard-break-trailing[2,5] enter:data[5,11] exit:data[5,11] exit:chunk-text[1,11] enter:attention-sequence[11,12] exit:attention-sequence[11,12] exit:emphasis[0,12] exit:chunk-text[0,12] exit:paragraph[0,13] enter:line-ending-blank[13,14] exit:line-ending-blank[13,14] enter:paragraph[14,23] enter:chunk-text[14,22] enter:data[14,22] exit:data[14,22] exit:chunk-text[14,22] exit:paragraph[14,23] enter:line-ending-blank[23,24] exit:line-ending-blank[23,24] enter:paragraph[24,33] enter:chunk-text[24,32] enter:data[24,26] exit:data[24,26] enter:emphasis[26,29] enter:attention-sequence[26,27] exit:attention-sequence[26,27] enter:chunk-text[27,28] enter:data[27,28] exit:data[27,28] exit:chunk-text[27,28] enter:attention-sequence[28,29] exit:attention-sequence[28,29] exit:emphasis[26,29] enter:data[29,32] exit:data[29,32] exit:chunk-text[24,32] exit:paragraph[24,33] end=33
```

## parses: tree

```
Root[0,33]
  children[0]: Paragraph[0,13]
    children: Emphasis[0,12] underscore
      children[0]: Text[1,2] value="a"
      children[1]: Break[2,5]
      children[2]: Text[9,11] value="~~"
  children[1]: Paragraph[14,23]
    children: Text[14,22] value="**~a~**b"
  children[2]: Paragraph[24,33]
    children[0]: Text[24,26] value="~~"
    children[1]: Emphasis[26,29]
      children: Text[27,28] value="c"
    children[2]: Text[29,32] value="~~d"
```

## prints {"mode":"beautify"}: code

```
_a\
~~_

**~a~**b

~~*c*~~d
```

## prints {"mode":"copy"}: code

```
_a  
    ~~_

**~a~**b

~~*c*~~d

```
