## tokenizes: tokens

```
comment[0,58|2,56|0,2]/* whitespace[58,59] delim[59,60] ident[60,63] comma[63,64] whitespace[64,65] comment[65,123|67,121|65,67]/* whitespace[123,124] delim[124,125] ident[125,128] comma[128,129] whitespace[129,130] comment[130,188|132,186|130,132]/* whitespace[188,189] delim[189,190] ident[190,193] whitespace[193,194] left-curly-bracket[194,195] right-curly-bracket[195,196] end=196
```

## parses: tree

```
Stylesheet[58,196]
  rules: QualifiedRule[59,196] block[194,196]
    prelude[0]: Delim[59,60] value="."
    prelude[1]: Ident[60,63] value="foo"
    prelude[2]: Comma[63,64] value=","
    prelude[3]: Whitespace[64,65] value=" "
    prelude[4]: Whitespace[123,124] value="\n"
    prelude[5]: Delim[124,125] value="."
    prelude[6]: Ident[125,128] value="foo"
    prelude[7]: Comma[128,129] value=","
    prelude[8]: Whitespace[129,130] value="\n"
    prelude[9]: Whitespace[188,189] value="\n"
    prelude[10]: Delim[189,190] value="."
    prelude[11]: Ident[190,193] value="foo"
    prelude[12]: Whitespace[193,194] value="\n"
```

## prints {"mode":"beautify"}: code

```
/* stylelint-disable-next-line selector-disallowed-list */
.foo, /* stylelint-disable-next-line selector-disallowed-list */
.foo,
/* stylelint-disable-next-line selector-disallowed-list */
.foo {
}

```

## prints {"mode":"copy"}: code

```
/* stylelint-disable-next-line selector-disallowed-list */
.foo, /* stylelint-disable-next-line selector-disallowed-list */
.foo,
/* stylelint-disable-next-line selector-disallowed-list */
.foo
{}
```
