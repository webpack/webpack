## tokenizes: tokens

```
comment[0,68|2,66|0,2]/* whitespace[68,69] colon[69,70] ident[70,75] comma[75,76] whitespace[76,77] comment[77,145|79,143|77,79]/* whitespace[145,146] colon[146,147] ident[147,152] comma[152,153] whitespace[153,154] comment[154,222|156,220|154,156]/* whitespace[222,223] colon[223,224] ident[224,229] whitespace[229,230] left-curly-bracket[230,231] right-curly-bracket[231,232] end=232
```

## parses: tree

```
Stylesheet[68,232]
  rules: QualifiedRule[69,232] block[230,232]
    prelude[0]: Colon[69,70] value=":"
    prelude[1]: Ident[70,75] value="focus"
    prelude[2]: Comma[75,76] value=","
    prelude[3]: Whitespace[76,77] value=" "
    prelude[4]: Whitespace[145,146] value="\n"
    prelude[5]: Colon[146,147] value=":"
    prelude[6]: Ident[147,152] value="focus"
    prelude[7]: Comma[152,153] value=","
    prelude[8]: Whitespace[153,154] value="\n"
    prelude[9]: Whitespace[222,223] value="\n"
    prelude[10]: Colon[223,224] value=":"
    prelude[11]: Ident[224,229] value="focus"
    prelude[12]: Whitespace[229,230] value="\n"
```

## prints {"mode":"beautify"}: code

```
/* stylelint-disable-next-line selector-pseudo-class-allowed-list */
:focus, /* stylelint-disable-next-line selector-pseudo-class-allowed-list */
:focus,
/* stylelint-disable-next-line selector-pseudo-class-allowed-list */
:focus {
}

```

## prints {"mode":"copy"}: code

```
/* stylelint-disable-next-line selector-pseudo-class-allowed-list */
:focus, /* stylelint-disable-next-line selector-pseudo-class-allowed-list */
:focus,
/* stylelint-disable-next-line selector-pseudo-class-allowed-list */
:focus
{}
```
