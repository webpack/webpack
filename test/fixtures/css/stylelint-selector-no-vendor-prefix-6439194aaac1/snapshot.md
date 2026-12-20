## tokenizes: tokens

```
comment[0,59|2,57|0,2]/* whitespace[59,60] colon[60,61] ident[61,75] comma[75,76] whitespace[76,77] comment[77,136|79,134|77,79]/* whitespace[136,137] colon[137,138] ident[138,152] comma[152,153] whitespace[153,154] comment[154,213|156,211|154,156]/* whitespace[213,214] colon[214,215] ident[215,229] whitespace[229,230] left-curly-bracket[230,231] right-curly-bracket[231,232] end=232
```

## parses: tree

```
Stylesheet[59,232]
  rules: QualifiedRule[60,232] block[230,232]
    prelude[0]: Colon[60,61] value=":"
    prelude[1]: Ident[61,75] value="-ms-fullscreen"
    prelude[2]: Comma[75,76] value=","
    prelude[3]: Whitespace[76,77] value=" "
    prelude[4]: Whitespace[136,137] value="\n"
    prelude[5]: Colon[137,138] value=":"
    prelude[6]: Ident[138,152] value="-ms-fullscreen"
    prelude[7]: Comma[152,153] value=","
    prelude[8]: Whitespace[153,154] value="\n"
    prelude[9]: Whitespace[213,214] value="\n"
    prelude[10]: Colon[214,215] value=":"
    prelude[11]: Ident[215,229] value="-ms-fullscreen"
    prelude[12]: Whitespace[229,230] value="\n"
```

## prints {"mode":"beautify"}: code

```
/* stylelint-disable-next-line selector-no-vendor-prefix */
:-ms-fullscreen, /* stylelint-disable-next-line selector-no-vendor-prefix */
:-ms-fullscreen,
/* stylelint-disable-next-line selector-no-vendor-prefix */
:-ms-fullscreen {
}

```

## prints {"mode":"copy"}: code

```
/* stylelint-disable-next-line selector-no-vendor-prefix */
:-ms-fullscreen, /* stylelint-disable-next-line selector-no-vendor-prefix */
:-ms-fullscreen,
/* stylelint-disable-next-line selector-no-vendor-prefix */
:-ms-fullscreen
{}
```
