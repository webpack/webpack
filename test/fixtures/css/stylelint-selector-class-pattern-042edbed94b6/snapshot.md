## tokenizes: tokens

```
comment[0,15|2,13|0,2]/* whitespace[15,16] ident[16,17] whitespace[17,18] delim[18,19] ident[19,22] comma[22,23] whitespace[23,24] comment[24,39|26,37|24,26]/* whitespace[39,40] ident[40,41] whitespace[41,42] delim[42,43] ident[43,46] comma[46,47] whitespace[47,48] comment[48,63|50,61|48,50]/* whitespace[63,64] ident[64,65] whitespace[65,66] delim[66,67] ident[67,70] whitespace[70,71] left-curly-bracket[71,72] right-curly-bracket[72,73] end=73
```

## parses: tree

```
Stylesheet[15,73]
  rules: QualifiedRule[16,73] block[71,73]
    prelude[0]: Ident[16,17] value="a"
    prelude[1]: Whitespace[17,18] value=" "
    prelude[2]: Delim[18,19] value="."
    prelude[3]: Ident[19,22] value="foo"
    prelude[4]: Comma[22,23] value=","
    prelude[5]: Whitespace[23,24] value=" "
    prelude[6]: Whitespace[39,40] value="\n"
    prelude[7]: Ident[40,41] value="a"
    prelude[8]: Whitespace[41,42] value=" "
    prelude[9]: Delim[42,43] value="."
    prelude[10]: Ident[43,46] value="bar"
    prelude[11]: Comma[46,47] value=","
    prelude[12]: Whitespace[47,48] value="\n"
    prelude[13]: Whitespace[63,64] value="\n"
    prelude[14]: Ident[64,65] value="a"
    prelude[15]: Whitespace[65,66] value=" "
    prelude[16]: Delim[66,67] value="."
    prelude[17]: Ident[67,70] value="foo"
    prelude[18]: Whitespace[70,71] value="\n"
```

## prints {"mode":"beautify"}: code

```
/* a comment */
a .foo, /* a comment */
a .bar,
/* a comment */
  a
  .foo {
}

```

## prints {"mode":"copy"}: code

```
/* a comment */
a .foo, /* a comment */
a .bar,
/* a comment */
a .foo
{}
```
