## tokenizes: tokens

```
comment[0,72|2,70|0,2]/* whitespace[72,73] ident[73,74] colon[74,75] colon[75,76] ident[76,81] comma[81,82] whitespace[82,83] comment[83,155|85,153|83,85]/* whitespace[155,156] ident[156,157] colon[157,158] colon[158,159] ident[159,164] comma[164,165] whitespace[165,166] comment[166,238|168,236|166,168]/* whitespace[238,239] ident[239,240] colon[240,241] colon[241,242] ident[242,247] whitespace[247,248] left-curly-bracket[248,249] right-curly-bracket[249,250] end=250
```

## parses: tree

```
Stylesheet[72,250]
  rules: QualifiedRule[73,250] block[248,250]
    prelude[0]: Ident[73,74] value="a"
    prelude[1]: Colon[74,75] value=":"
    prelude[2]: Colon[75,76] value=":"
    prelude[3]: Ident[76,81] value="after"
    prelude[4]: Comma[81,82] value=","
    prelude[5]: Whitespace[82,83] value=" "
    prelude[6]: Whitespace[155,156] value="\n"
    prelude[7]: Ident[156,157] value="a"
    prelude[8]: Colon[157,158] value=":"
    prelude[9]: Colon[158,159] value=":"
    prelude[10]: Ident[159,164] value="after"
    prelude[11]: Comma[164,165] value=","
    prelude[12]: Whitespace[165,166] value="\n"
    prelude[13]: Whitespace[238,239] value="\n"
    prelude[14]: Ident[239,240] value="a"
    prelude[15]: Colon[240,241] value=":"
    prelude[16]: Colon[241,242] value=":"
    prelude[17]: Ident[242,247] value="after"
    prelude[18]: Whitespace[247,248] value="\n"
```

## prints {"mode":"beautify"}: code

```
/* stylelint-disable-next-line selector-pseudo-element-colon-notation */
a::after, /* stylelint-disable-next-line selector-pseudo-element-colon-notation */
a::after,
/* stylelint-disable-next-line selector-pseudo-element-colon-notation */
a::after {
}

```

## prints {"mode":"copy"}: code

```
/* stylelint-disable-next-line selector-pseudo-element-colon-notation */
a::after, /* stylelint-disable-next-line selector-pseudo-element-colon-notation */
a::after,
/* stylelint-disable-next-line selector-pseudo-element-colon-notation */
a::after
{}
```
