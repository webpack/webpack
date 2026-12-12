## tokenizes: tokens

```
enter:paragraph[0,75] enter:chunk-text[0,74] enter:data[0,74] exit:data[0,74] exit:chunk-text[0,74] exit:paragraph[0,75] end=75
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

## prints {"mode":"copy"}: code

```
$ P\Big(\mathop{\cup}\limits^n_{i=1}A_i\Big) = \sum\limits^n_{i=1}P(A_i) $

```
