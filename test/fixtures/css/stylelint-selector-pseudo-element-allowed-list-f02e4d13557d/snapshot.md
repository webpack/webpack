## tokenizes: tokens

```
comment[0,70|2,68|0,2]/* whitespace[70,71] ident[71,72] colon[72,73] colon[73,74] ident[74,79] comma[79,80] whitespace[80,81] comment[81,151|83,149|81,83]/* whitespace[151,152] ident[152,153] colon[153,154] colon[154,155] ident[155,160] comma[160,161] whitespace[161,162] comment[162,232|164,230|162,164]/* whitespace[232,233] ident[233,234] colon[234,235] colon[235,236] ident[236,241] whitespace[241,242] left-curly-bracket[242,243] right-curly-bracket[243,244] end=244
```

## parses: tree

```
Stylesheet[70,244]
  rules: QualifiedRule[71,244] block[242,244]
    prelude[0]: Ident[71,72] value="a"
    prelude[1]: Colon[72,73] value=":"
    prelude[2]: Colon[73,74] value=":"
    prelude[3]: Ident[74,79] value="after"
    prelude[4]: Comma[79,80] value=","
    prelude[5]: Whitespace[80,81] value=" "
    prelude[6]: Whitespace[151,152] value="\n"
    prelude[7]: Ident[152,153] value="a"
    prelude[8]: Colon[153,154] value=":"
    prelude[9]: Colon[154,155] value=":"
    prelude[10]: Ident[155,160] value="after"
    prelude[11]: Comma[160,161] value=","
    prelude[12]: Whitespace[161,162] value="\n"
    prelude[13]: Whitespace[232,233] value="\n"
    prelude[14]: Ident[233,234] value="a"
    prelude[15]: Colon[234,235] value=":"
    prelude[16]: Colon[235,236] value=":"
    prelude[17]: Ident[236,241] value="after"
    prelude[18]: Whitespace[241,242] value="\n"
```

## prints {"mode":"beautify"}: code

```
/* stylelint-disable-next-line selector-pseudo-element-allowed-list */
a::after, /* stylelint-disable-next-line selector-pseudo-element-allowed-list */
a::after,
/* stylelint-disable-next-line selector-pseudo-element-allowed-list */
a::after {
}

```

## prints {"mode":"copy"}: code

```
/* stylelint-disable-next-line selector-pseudo-element-allowed-list */
a::after, /* stylelint-disable-next-line selector-pseudo-element-allowed-list */
a::after,
/* stylelint-disable-next-line selector-pseudo-element-allowed-list */
a::after
{}
```
