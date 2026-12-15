## tokenizes: tokens

```
comment[0,15|2,13|0,2]/* whitespace[15,16] delim[16,17] ident[17,20] comma[20,21] whitespace[21,22] comment[22,37|24,35|22,24]/* whitespace[37,38] delim[38,39] ident[39,42] comma[42,43] whitespace[43,44] comment[44,59|46,57|44,46]/* whitespace[59,60] delim[60,61] ident[61,64] whitespace[64,65] left-curly-bracket[65,66] right-curly-bracket[66,67] end=67
```

## parses: tree

```
Stylesheet[15,67]
  rules: QualifiedRule[16,67] block[65,67]
    prelude[0]: Delim[16,17] value="."
    prelude[1]: Ident[17,20] value="foo"
    prelude[2]: Comma[20,21] value=","
    prelude[3]: Whitespace[21,22] value=" "
    prelude[4]: Whitespace[37,38] value="\n"
    prelude[5]: Delim[38,39] value="."
    prelude[6]: Ident[39,42] value="bar"
    prelude[7]: Comma[42,43] value=","
    prelude[8]: Whitespace[43,44] value="\n"
    prelude[9]: Whitespace[59,60] value="\n"
    prelude[10]: Delim[60,61] value="."
    prelude[11]: Ident[61,64] value="foo"
    prelude[12]: Whitespace[64,65] value="\n"
```

## prints {"mode":"beautify"}: code

```
/* a comment */
.foo, /* a comment */
.bar,
/* a comment */
.foo {
}

```

## prints {"mode":"copy"}: code

```
/* a comment */
.foo, /* a comment */
.bar,
/* a comment */
.foo
{}
```
