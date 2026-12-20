## tokenizes: tokens

```
delim[0,1] ident[1,6] whitespace[6,7] ident[7,10] whitespace[10,11] delim[11,12] ident[12,17] whitespace[17,18] delim[18,19] ident[19,27] whitespace[27,28] left-curly-bracket[28,29] right-curly-bracket[29,30] end=30
```

## parses: tree

```
Stylesheet[0,30]
  rules: QualifiedRule[0,30] block[28,30]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,6] value="thing"
    prelude[2]: Whitespace[6,7] value=" "
    prelude[3]: Ident[7,10] value="div"
    prelude[4]: Whitespace[10,11] value=" "
    prelude[5]: Delim[11,12] value="."
    prelude[6]: Ident[12,17] value="thing"
    prelude[7]: Whitespace[17,18] value=" "
    prelude[8]: Delim[18,19] value="."
    prelude[9]: Ident[19,27] value="sausages"
    prelude[10]: Whitespace[27,28] value=" "
```

## prints {"mode":"beautify"}: code

```
.thing div .thing .sausages {
}

```

## prints {"mode":"copy"}: code

```
.thing div .thing .sausages {}
```
