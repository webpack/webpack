## tokenizes: tokens

```
comment[0,66|2,64|0,2]/* whitespace[66,67] colon[67,68] ident[68,75] comma[75,76] whitespace[76,77] comment[77,143|79,141|77,79]/* whitespace[143,144] colon[144,145] ident[145,152] comma[152,153] whitespace[153,154] comment[154,220|156,218|154,156]/* whitespace[220,221] colon[221,222] ident[222,229] whitespace[229,230] left-curly-bracket[230,231] right-curly-bracket[231,232] end=232
```

## parses: tree

```
Stylesheet[66,232]
  rules: QualifiedRule[67,232] block[230,232]
    prelude[0]: Colon[67,68] value=":"
    prelude[1]: Ident[68,75] value="unknown"
    prelude[2]: Comma[75,76] value=","
    prelude[3]: Whitespace[76,77] value=" "
    prelude[4]: Whitespace[143,144] value="\n"
    prelude[5]: Colon[144,145] value=":"
    prelude[6]: Ident[145,152] value="unknown"
    prelude[7]: Comma[152,153] value=","
    prelude[8]: Whitespace[153,154] value="\n"
    prelude[9]: Whitespace[220,221] value="\n"
    prelude[10]: Colon[221,222] value=":"
    prelude[11]: Ident[222,229] value="unknown"
    prelude[12]: Whitespace[229,230] value="\n"
```

## prints {"mode":"beautify"}: code

```
/* stylelint-disable-next-line selector-pseudo-class-no-unknown */
:unknown, /* stylelint-disable-next-line selector-pseudo-class-no-unknown */
:unknown,
/* stylelint-disable-next-line selector-pseudo-class-no-unknown */
:unknown {
}

```

## prints {"mode":"copy"}: code

```
/* stylelint-disable-next-line selector-pseudo-class-no-unknown */
:unknown, /* stylelint-disable-next-line selector-pseudo-class-no-unknown */
:unknown,
/* stylelint-disable-next-line selector-pseudo-class-no-unknown */
:unknown
{}
```
