## tokenizes: tokens

```
enter:paragraph[0,73] enter:chunk-text[0,72] enter:strong[0,32] enter:attention-sequence[0,2] exit:attention-sequence[0,2] enter:chunk-text[2,30] enter:data[2,4] exit:data[2,4] enter:emphasis[4,28] enter:attention-sequence[4,5] exit:attention-sequence[4,5] enter:chunk-text[5,27] enter:data[5,27] exit:data[5,27] exit:chunk-text[5,27] enter:attention-sequence[27,28] exit:attention-sequence[27,28] exit:emphasis[4,28] enter:data[28,30] exit:data[28,30] exit:chunk-text[2,30] enter:attention-sequence[30,32] exit:attention-sequence[30,32] exit:strong[0,32] enter:data[32,35] exit:data[32,35] enter:emphasis[35,70] enter:attention-sequence[35,36] exit:attention-sequence[35,36] enter:chunk-text[36,69] enter:strong[36,69] enter:attention-sequence[36,38] exit:attention-sequence[36,38] enter:chunk-text[38,67] enter:code-text[38,67] enter:code-text-sequence[38,39] exit:code-text-sequence[38,39] enter:code-text-data[39,66] exit:code-text-data[39,66] enter:code-text-sequence[66,67] exit:code-text-sequence[66,67] exit:code-text[38,67] exit:chunk-text[38,67] enter:attention-sequence[67,69] exit:attention-sequence[67,69] exit:strong[36,69] exit:chunk-text[36,69] enter:attention-sequence[69,70] exit:attention-sequence[69,70] exit:emphasis[35,70] enter:data[70,72] exit:data[70,72] exit:chunk-text[0,72] exit:paragraph[0,73] end=73
```

## parses: tree

```
Root[0,73]
  children: Paragraph[0,73]
    children[0]: Strong[0,32]
      children[0]: Text[2,4] value="~~"
      children[1]: Emphasis[4,28] underscore
        children: Text[5,27] value="strong strike emphasis"
      children[2]: Text[28,30] value="~~"
    children[1]: Text[32,35] value=" ~~"
    children[2]: Emphasis[35,70]
      children: Strong[36,69] underscore
        children: InlineCode[38,67] value="strike emphasis strong code"
    children[3]: Text[70,72] value="~~"
```

## prints {"mode":"beautify"}: code

```
**~~_strong strike emphasis_~~** ~~*__`strike emphasis strong code`__*~~
```

## prints {"mode":"copy"}: code

```
**~~_strong strike emphasis_~~** ~~*__`strike emphasis strong code`__*~~

```
