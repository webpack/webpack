## tokenizes: tokens

```
comment[0,56|2,54|0,2]/* whitespace[56,57] ident[57,58] whitespace[58,59] delim[59,60] ident[60,63] comma[63,64] whitespace[64,65] comment[65,121|67,119|65,67]/* whitespace[121,122] ident[122,123] whitespace[123,124] delim[124,125] ident[125,128] comma[128,129] whitespace[129,130] comment[130,186|132,184|130,132]/* whitespace[186,187] ident[187,188] whitespace[188,189] delim[189,190] ident[190,193] whitespace[193,194] left-curly-bracket[194,195] right-curly-bracket[195,196] end=196
```

## parses: tree

```
Stylesheet[56,196]
  rules: QualifiedRule[57,196] block[194,196]
    prelude[0]: Ident[57,58] value="a"
    prelude[1]: Whitespace[58,59] value=" "
    prelude[2]: Delim[59,60] value="."
    prelude[3]: Ident[60,63] value="foo"
    prelude[4]: Comma[63,64] value=","
    prelude[5]: Whitespace[64,65] value=" "
    prelude[6]: Whitespace[121,122] value="\n"
    prelude[7]: Ident[122,123] value="a"
    prelude[8]: Whitespace[123,124] value=" "
    prelude[9]: Delim[124,125] value="."
    prelude[10]: Ident[125,128] value="foo"
    prelude[11]: Comma[128,129] value=","
    prelude[12]: Whitespace[129,130] value="\n"
    prelude[13]: Whitespace[186,187] value="\n"
    prelude[14]: Ident[187,188] value="a"
    prelude[15]: Whitespace[188,189] value=" "
    prelude[16]: Delim[189,190] value="."
    prelude[17]: Ident[190,193] value="foo"
    prelude[18]: Whitespace[193,194] value="\n"
```

## prints {"mode":"beautify"}: code

```
/* stylelint-disable-next-line selector-class-pattern */
a .foo, /* stylelint-disable-next-line selector-class-pattern */
a .foo,
/* stylelint-disable-next-line selector-class-pattern */
  a
  .foo {
}

```

## prints {"mode":"copy"}: code

```
/* stylelint-disable-next-line selector-class-pattern */
a .foo, /* stylelint-disable-next-line selector-class-pattern */
a .foo,
/* stylelint-disable-next-line selector-class-pattern */
a .foo
{}
```
