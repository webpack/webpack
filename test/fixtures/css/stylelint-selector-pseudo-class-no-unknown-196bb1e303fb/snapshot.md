## tokenizes: tokens

```
comment[0,66|2,64|0,2]/* whitespace[66,67] at-keyword[67,72|68,72] whitespace[72,73] colon[73,74] ident[74,81] comma[81,82] whitespace[82,83] comment[83,149|85,147|83,85]/* whitespace[149,150] at-keyword[150,155|151,155] whitespace[155,156] colon[156,157] ident[157,164] comma[164,165] whitespace[165,166] comment[166,232|168,230|166,168]/* whitespace[232,233] at-keyword[233,238|234,238] whitespace[238,239] colon[239,240] ident[240,247] whitespace[247,248] left-curly-bracket[248,249] right-curly-bracket[249,250] end=250
```

## parses: tree

```
Stylesheet[66,250]
  rules: AtRule[67,250] name="page" name[68,72] block[248,250]
    prelude[0]: Whitespace[72,73] value=" "
    prelude[1]: Colon[73,74] value=":"
    prelude[2]: Ident[74,81] value="unknown"
    prelude[3]: Comma[81,82] value=","
    prelude[4]: Whitespace[82,83] value=" "
    prelude[5]: Whitespace[149,150] value="\n"
    prelude[6]: AtKeyword[150,155] value="page" name[151,155]
    prelude[7]: Whitespace[155,156] value=" "
    prelude[8]: Colon[156,157] value=":"
    prelude[9]: Ident[157,164] value="unknown"
    prelude[10]: Comma[164,165] value=","
    prelude[11]: Whitespace[165,166] value="\n"
    prelude[12]: Whitespace[232,233] value="\n"
    prelude[13]: AtKeyword[233,238] value="page" name[234,238]
    prelude[14]: Whitespace[238,239] value=" "
    prelude[15]: Colon[239,240] value=":"
    prelude[16]: Ident[240,247] value="unknown"
    prelude[17]: Whitespace[247,248] value="\n"
```

## prints {"mode":"beautify"}: code

```
/* stylelint-disable-next-line selector-pseudo-class-no-unknown */
@page :unknown, /* stylelint-disable-next-line selector-pseudo-class-no-unknown */ @page :unknown, /* stylelint-disable-next-line selector-pseudo-class-no-unknown */ @page :unknown {
}

```

## prints {"mode":"minify"}: code

```
@page :unknown,@page :unknown,@page :unknown{}
```

## prints {"mode":"copy"}: code

```
/* stylelint-disable-next-line selector-pseudo-class-no-unknown */
@page :unknown, /* stylelint-disable-next-line selector-pseudo-class-no-unknown */
@page :unknown,
/* stylelint-disable-next-line selector-pseudo-class-no-unknown */
@page :unknown
{}
```
