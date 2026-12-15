## tokenizes: tokens

```
delim[0,1] ident[1,6] whitespace[6,7] ident[7,10] whitespace[10,11] delim[11,12] ident[12,17] comma[17,18] whitespace[18,19] delim[19,20] ident[20,28] whitespace[28,29] delim[29,30] ident[30,37] whitespace[37,38] delim[38,39] ident[39,44] whitespace[44,45] ident[45,46] whitespace[46,47] left-curly-bracket[47,48] right-curly-bracket[48,49] end=49
```

## parses: tree

```
Stylesheet[0,49]
  rules: QualifiedRule[0,49] block[47,49]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,6] value="thing"
    prelude[2]: Whitespace[6,7] value=" "
    prelude[3]: Ident[7,10] value="div"
    prelude[4]: Whitespace[10,11] value=" "
    prelude[5]: Delim[11,12] value="."
    prelude[6]: Ident[12,17] value="thing"
    prelude[7]: Comma[17,18] value=","
    prelude[8]: Whitespace[18,19] value="\n"
    prelude[9]: Delim[19,20] value="."
    prelude[10]: Ident[20,28] value="sausages"
    prelude[11]: Whitespace[28,29] value=" "
    prelude[12]: Delim[29,30] value="."
    prelude[13]: Ident[30,37] value="burgers"
    prelude[14]: Whitespace[37,38] value=" "
    prelude[15]: Delim[38,39] value="."
    prelude[16]: Ident[39,44] value="bacon"
    prelude[17]: Whitespace[44,45] value=" "
    prelude[18]: Ident[45,46] value="a"
    prelude[19]: Whitespace[46,47] value=" "
```

## prints {"mode":"beautify"}: code

```
.thing div .thing,
.sausages .burgers .bacon a {
}

```

## prints {"mode":"copy"}: code

```
.thing div .thing,
.sausages .burgers .bacon a {}
```
