## tokenizes: tokens

```
comment[0,65|2,63|0,2]/* whitespace[65,66] ident[66,67] whitespace[67,68] ident[68,69] whitespace[69,70] ident[70,71] comma[71,72] whitespace[72,73] comment[73,138|75,136|73,75]/* whitespace[138,139] ident[139,140] whitespace[140,141] ident[141,142] whitespace[142,143] ident[143,144] comma[144,145] whitespace[145,146] comment[146,211|148,209|146,148]/* whitespace[211,212] ident[212,213] whitespace[213,214] ident[214,215] whitespace[215,216] ident[216,217] whitespace[217,218] left-curly-bracket[218,219] right-curly-bracket[219,220] end=220
```

## parses: tree

```
Stylesheet[65,220]
  rules: QualifiedRule[66,220] block[218,220]
    prelude[0]: Ident[66,67] value="a"
    prelude[1]: Whitespace[67,68] value=" "
    prelude[2]: Ident[68,69] value="b"
    prelude[3]: Whitespace[69,70] value=" "
    prelude[4]: Ident[70,71] value="c"
    prelude[5]: Comma[71,72] value=","
    prelude[6]: Whitespace[72,73] value=" "
    prelude[7]: Whitespace[138,139] value="\n"
    prelude[8]: Ident[139,140] value="a"
    prelude[9]: Whitespace[140,141] value=" "
    prelude[10]: Ident[141,142] value="b"
    prelude[11]: Whitespace[142,143] value=" "
    prelude[12]: Ident[143,144] value="c"
    prelude[13]: Comma[144,145] value=","
    prelude[14]: Whitespace[145,146] value="\n"
    prelude[15]: Whitespace[211,212] value="\n"
    prelude[16]: Ident[212,213] value="a"
    prelude[17]: Whitespace[213,214] value=" "
    prelude[18]: Ident[214,215] value="b"
    prelude[19]: Whitespace[215,216] value=" "
    prelude[20]: Ident[216,217] value="c"
    prelude[21]: Whitespace[217,218] value="\n"
```

## prints {"mode":"beautify"}: code

```
/* stylelint-disable-next-line selector-max-compound-selectors */
a b c, /* stylelint-disable-next-line selector-max-compound-selectors */
a b c,
/* stylelint-disable-next-line selector-max-compound-selectors */
  a
  b
  c {
}

```

## prints {"mode":"copy"}: code

```
/* stylelint-disable-next-line selector-max-compound-selectors */
a b c, /* stylelint-disable-next-line selector-max-compound-selectors */
a b c,
/* stylelint-disable-next-line selector-max-compound-selectors */
a b c
{}
```
