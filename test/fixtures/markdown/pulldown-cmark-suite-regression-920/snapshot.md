## tokenizes: tokens

```
enter:paragraph[0,73] enter:chunk-text[0,72] enter:emphasis[0,32] enter:attention-sequence[0,1] exit:attention-sequence[0,1] enter:chunk-text[1,31] enter:data[1,3] exit:data[1,3] enter:strong[3,29] enter:attention-sequence[3,5] exit:attention-sequence[3,5] enter:chunk-text[5,27] enter:data[5,27] exit:data[5,27] exit:chunk-text[5,27] enter:attention-sequence[27,29] exit:attention-sequence[27,29] exit:strong[3,29] enter:data[29,31] exit:data[29,31] exit:chunk-text[1,31] enter:attention-sequence[31,32] exit:attention-sequence[31,32] exit:emphasis[0,32] enter:data[32,35] exit:data[32,35] enter:emphasis[35,70] enter:attention-sequence[35,36] exit:attention-sequence[35,36] enter:chunk-text[36,69] enter:strong[36,69] enter:attention-sequence[36,38] exit:attention-sequence[36,38] enter:chunk-text[38,67] enter:code-text[38,67] enter:code-text-sequence[38,39] exit:code-text-sequence[38,39] enter:code-text-data[39,66] exit:code-text-data[39,66] enter:code-text-sequence[66,67] exit:code-text-sequence[66,67] exit:code-text[38,67] exit:chunk-text[38,67] enter:attention-sequence[67,69] exit:attention-sequence[67,69] exit:strong[36,69] exit:chunk-text[36,69] enter:attention-sequence[69,70] exit:attention-sequence[69,70] exit:emphasis[35,70] enter:data[70,72] exit:data[70,72] exit:chunk-text[0,72] exit:paragraph[0,73] end=73
```

## parses: tree

```
Root[0,73]
  children: Paragraph[0,73]
    children[0]: Emphasis[0,32]
      children[0]: Text[1,3] value="~~"
      children[1]: Strong[3,29] underscore
        children: Text[5,27] value="emphasis strike strong"
      children[2]: Text[29,31] value="~~"
    children[1]: Text[32,35] value=" ~~"
    children[2]: Emphasis[35,70]
      children: Strong[36,69] underscore
        children: InlineCode[38,67] value="strike emphasis strong code"
    children[3]: Text[70,72] value="~~"
```

## prints {"mode":"beautify"}: code

```
*~~__emphasis strike strong__~~* ~~*__`strike emphasis strong code`__*~~
```

## prints {"mode":"copy"}: code

```
*~~__emphasis strike strong__~~* ~~*__`strike emphasis strong code`__*~~

```
