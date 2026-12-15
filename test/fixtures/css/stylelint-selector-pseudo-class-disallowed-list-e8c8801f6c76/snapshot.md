## tokenizes: tokens

```
comment[0,71|2,69|0,2]/* whitespace[71,72] colon[72,73] ident[73,78] comma[78,79] whitespace[79,80] comment[80,151|82,149|80,82]/* whitespace[151,152] colon[152,153] ident[153,158] comma[158,159] whitespace[159,160] comment[160,231|162,229|160,162]/* whitespace[231,232] colon[232,233] ident[233,238] whitespace[238,239] left-curly-bracket[239,240] right-curly-bracket[240,241] end=241
```

## parses: tree

```
Stylesheet[71,241]
  rules: QualifiedRule[72,241] block[239,241]
    prelude[0]: Colon[72,73] value=":"
    prelude[1]: Ident[73,78] value="focus"
    prelude[2]: Comma[78,79] value=","
    prelude[3]: Whitespace[79,80] value=" "
    prelude[4]: Whitespace[151,152] value="\n"
    prelude[5]: Colon[152,153] value=":"
    prelude[6]: Ident[153,158] value="focus"
    prelude[7]: Comma[158,159] value=","
    prelude[8]: Whitespace[159,160] value="\n"
    prelude[9]: Whitespace[231,232] value="\n"
    prelude[10]: Colon[232,233] value=":"
    prelude[11]: Ident[233,238] value="focus"
    prelude[12]: Whitespace[238,239] value="\n"
```

## prints {"mode":"beautify"}: code

```
/* stylelint-disable-next-line selector-pseudo-class-disallowed-list */
:focus, /* stylelint-disable-next-line selector-pseudo-class-disallowed-list */
:focus,
/* stylelint-disable-next-line selector-pseudo-class-disallowed-list */
:focus {
}

```

## prints {"mode":"copy"}: code

```
/* stylelint-disable-next-line selector-pseudo-class-disallowed-list */
:focus, /* stylelint-disable-next-line selector-pseudo-class-disallowed-list */
:focus,
/* stylelint-disable-next-line selector-pseudo-class-disallowed-list */
:focus
{}
```
