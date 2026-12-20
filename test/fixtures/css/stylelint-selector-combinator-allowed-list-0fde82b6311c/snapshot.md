## tokenizes: tokens

```
comment[0,66|2,64|0,2]/* whitespace[66,67] ident[67,68] whitespace[68,69] delim[69,70] whitespace[70,71] ident[71,72] comma[72,73] whitespace[73,74] comment[74,140|76,138|74,76]/* whitespace[140,141] ident[141,142] whitespace[142,143] delim[143,144] whitespace[144,145] ident[145,146] comma[146,147] whitespace[147,148] comment[148,214|150,212|148,150]/* whitespace[214,215] ident[215,216] whitespace[216,217] delim[217,218] whitespace[218,219] ident[219,220] whitespace[220,221] left-curly-bracket[221,222] right-curly-bracket[222,223] end=223
```

## parses: tree

```
Stylesheet[66,223]
  rules: QualifiedRule[67,223] block[221,223]
    prelude[0]: Ident[67,68] value="a"
    prelude[1]: Whitespace[68,69] value=" "
    prelude[2]: Delim[69,70] value="+"
    prelude[3]: Whitespace[70,71] value=" "
    prelude[4]: Ident[71,72] value="b"
    prelude[5]: Comma[72,73] value=","
    prelude[6]: Whitespace[73,74] value=" "
    prelude[7]: Whitespace[140,141] value="\n"
    prelude[8]: Ident[141,142] value="a"
    prelude[9]: Whitespace[142,143] value=" "
    prelude[10]: Delim[143,144] value="+"
    prelude[11]: Whitespace[144,145] value=" "
    prelude[12]: Ident[145,146] value="b"
    prelude[13]: Comma[146,147] value=","
    prelude[14]: Whitespace[147,148] value="\n"
    prelude[15]: Whitespace[214,215] value="\n"
    prelude[16]: Ident[215,216] value="a"
    prelude[17]: Whitespace[216,217] value=" "
    prelude[18]: Delim[217,218] value="+"
    prelude[19]: Whitespace[218,219] value=" "
    prelude[20]: Ident[219,220] value="b"
    prelude[21]: Whitespace[220,221] value="\n"
```

## prints {"mode":"beautify"}: code

```
/* stylelint-disable-next-line selector-combinator-allowed-list */
a + b, /* stylelint-disable-next-line selector-combinator-allowed-list */
a + b,
/* stylelint-disable-next-line selector-combinator-allowed-list */
  a
  + b {
}

```

## prints {"mode":"copy"}: code

```
/* stylelint-disable-next-line selector-combinator-allowed-list */
a + b, /* stylelint-disable-next-line selector-combinator-allowed-list */
a + b,
/* stylelint-disable-next-line selector-combinator-allowed-list */
a + b
{}
```
