## tokenizes: tokens

```
enter:paragraph[0,75] enter:chunk-text[0,74] enter:data[0,30] exit:data[0,30] enter:emphasis[30,38] enter:attention-sequence[30,31] exit:attention-sequence[30,31] enter:chunk-text[31,37] enter:data[31,37] exit:data[31,37] exit:chunk-text[31,37] enter:attention-sequence[37,38] exit:attention-sequence[37,38] exit:emphasis[30,38] enter:data[38,60] exit:data[38,60] enter:emphasis[60,70] enter:attention-sequence[60,61] exit:attention-sequence[60,61] enter:chunk-text[61,69] enter:data[61,69] exit:data[61,69] exit:chunk-text[61,69] enter:attention-sequence[69,70] exit:attention-sequence[69,70] exit:emphasis[60,70] enter:data[70,74] exit:data[70,74] exit:chunk-text[0,74] exit:paragraph[0,75] end=75
```

## parses: tree

```
Root[0,75]
  children: Paragraph[0,75]
    children: Text[0,74] value="$ P\\Big(\\mathop{\\cup}\\limits^n_{i=1}A_i\\Big) = \\sum\\limits^n_{i=1}P(A_i) $"
```

## prints {"mode":"beautify"}: code

```
$ P\Big(\mathop{\cup}\limits^n_{i=1}A_i\Big) = \sum\limits^n_{i=1}P(A_i) $
```
