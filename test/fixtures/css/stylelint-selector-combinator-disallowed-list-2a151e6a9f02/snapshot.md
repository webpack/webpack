## tokenizes: tokens

```
comment[0,69|2,67|0,2]/* whitespace[69,70] ident[70,71] whitespace[71,72] delim[72,73] whitespace[73,74] ident[74,75] comma[75,76] whitespace[76,77] comment[77,146|79,144|77,79]/* whitespace[146,147] ident[147,148] whitespace[148,149] delim[149,150] whitespace[150,151] ident[151,152] comma[152,153] whitespace[153,154] comment[154,223|156,221|154,156]/* whitespace[223,224] ident[224,225] whitespace[225,226] delim[226,227] whitespace[227,228] ident[228,229] whitespace[229,230] left-curly-bracket[230,231] right-curly-bracket[231,232] end=232
```

## parses: tree

```
Stylesheet[69,232]
  rules: QualifiedRule[70,232] block[230,232]
    prelude[0]: Ident[70,71] value="a"
    prelude[1]: Whitespace[71,72] value=" "
    prelude[2]: Delim[72,73] value="+"
    prelude[3]: Whitespace[73,74] value=" "
    prelude[4]: Ident[74,75] value="b"
    prelude[5]: Comma[75,76] value=","
    prelude[6]: Whitespace[76,77] value=" "
    prelude[7]: Whitespace[146,147] value="\n"
    prelude[8]: Ident[147,148] value="a"
    prelude[9]: Whitespace[148,149] value=" "
    prelude[10]: Delim[149,150] value="+"
    prelude[11]: Whitespace[150,151] value=" "
    prelude[12]: Ident[151,152] value="b"
    prelude[13]: Comma[152,153] value=","
    prelude[14]: Whitespace[153,154] value="\n"
    prelude[15]: Whitespace[223,224] value="\n"
    prelude[16]: Ident[224,225] value="a"
    prelude[17]: Whitespace[225,226] value=" "
    prelude[18]: Delim[226,227] value="+"
    prelude[19]: Whitespace[227,228] value=" "
    prelude[20]: Ident[228,229] value="b"
    prelude[21]: Whitespace[229,230] value="\n"
```

## prints {"mode":"beautify"}: code

```
/* stylelint-disable-next-line selector-combinator-disallowed-list */
a + b, /* stylelint-disable-next-line selector-combinator-disallowed-list */
a + b,
/* stylelint-disable-next-line selector-combinator-disallowed-list */
  a
  + b {
}

```

## prints {"mode":"copy"}: code

```
/* stylelint-disable-next-line selector-combinator-disallowed-list */
a + b, /* stylelint-disable-next-line selector-combinator-disallowed-list */
a + b,
/* stylelint-disable-next-line selector-combinator-disallowed-list */
a + b
{}
```
