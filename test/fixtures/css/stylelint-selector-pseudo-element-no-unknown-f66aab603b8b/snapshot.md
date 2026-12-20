## tokenizes: tokens

```
comment[0,68|2,66|0,2]/* whitespace[68,69] ident[69,70] colon[70,71] colon[71,72] ident[72,78] comma[78,79] whitespace[79,80] comment[80,148|82,146|80,82]/* whitespace[148,149] ident[149,150] colon[150,151] colon[151,152] ident[152,158] comma[158,159] whitespace[159,160] comment[160,228|162,226|160,162]/* whitespace[228,229] ident[229,230] colon[230,231] colon[231,232] ident[232,238] whitespace[238,239] left-curly-bracket[239,240] whitespace[240,241] right-curly-bracket[241,242] end=242
```

## parses: tree

```
Stylesheet[68,242]
  rules: QualifiedRule[69,242] block[239,242]
    prelude[0]: Ident[69,70] value="a"
    prelude[1]: Colon[70,71] value=":"
    prelude[2]: Colon[71,72] value=":"
    prelude[3]: Ident[72,78] value="pseudo"
    prelude[4]: Comma[78,79] value=","
    prelude[5]: Whitespace[79,80] value=" "
    prelude[6]: Whitespace[148,149] value="\n"
    prelude[7]: Ident[149,150] value="a"
    prelude[8]: Colon[150,151] value=":"
    prelude[9]: Colon[151,152] value=":"
    prelude[10]: Ident[152,158] value="pseudo"
    prelude[11]: Comma[158,159] value=","
    prelude[12]: Whitespace[159,160] value="\n"
    prelude[13]: Whitespace[228,229] value="\n"
    prelude[14]: Ident[229,230] value="a"
    prelude[15]: Colon[230,231] value=":"
    prelude[16]: Colon[231,232] value=":"
    prelude[17]: Ident[232,238] value="pseudo"
    prelude[18]: Whitespace[238,239] value="\n"
```

## prints {"mode":"beautify"}: code

```
/* stylelint-disable-next-line selector-pseudo-element-no-unknown */
a::pseudo, /* stylelint-disable-next-line selector-pseudo-element-no-unknown */
a::pseudo,
/* stylelint-disable-next-line selector-pseudo-element-no-unknown */
a::pseudo {
}

```

## prints {"mode":"copy"}: code

```
/* stylelint-disable-next-line selector-pseudo-element-no-unknown */
a::pseudo, /* stylelint-disable-next-line selector-pseudo-element-no-unknown */
a::pseudo,
/* stylelint-disable-next-line selector-pseudo-element-no-unknown */
a::pseudo
{ }
```
