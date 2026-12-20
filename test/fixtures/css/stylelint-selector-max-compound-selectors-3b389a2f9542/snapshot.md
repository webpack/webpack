## tokenizes: tokens

```
comment[0,15|2,13|0,2]/* whitespace[15,16] ident[16,17] whitespace[17,18] ident[18,19] whitespace[19,20] ident[20,21] comma[21,22] whitespace[22,23] comment[23,38|25,36|23,25]/* whitespace[38,39] ident[39,40] whitespace[40,41] ident[41,42] whitespace[42,43] ident[43,44] comma[44,45] whitespace[45,46] comment[46,61|48,59|46,48]/* whitespace[61,62] ident[62,63] whitespace[63,64] ident[64,65] whitespace[65,66] ident[66,67] whitespace[67,68] left-curly-bracket[68,69] right-curly-bracket[69,70] end=70
```

## parses: tree

```
Stylesheet[15,70]
  rules: QualifiedRule[16,70] block[68,70]
    prelude[0]: Ident[16,17] value="a"
    prelude[1]: Whitespace[17,18] value=" "
    prelude[2]: Ident[18,19] value="b"
    prelude[3]: Whitespace[19,20] value=" "
    prelude[4]: Ident[20,21] value="c"
    prelude[5]: Comma[21,22] value=","
    prelude[6]: Whitespace[22,23] value=" "
    prelude[7]: Whitespace[38,39] value="\n"
    prelude[8]: Ident[39,40] value="a"
    prelude[9]: Whitespace[40,41] value=" "
    prelude[10]: Ident[41,42] value="b"
    prelude[11]: Whitespace[42,43] value=" "
    prelude[12]: Ident[43,44] value="c"
    prelude[13]: Comma[44,45] value=","
    prelude[14]: Whitespace[45,46] value="\n"
    prelude[15]: Whitespace[61,62] value="\n"
    prelude[16]: Ident[62,63] value="a"
    prelude[17]: Whitespace[63,64] value=" "
    prelude[18]: Ident[64,65] value="b"
    prelude[19]: Whitespace[65,66] value=" "
    prelude[20]: Ident[66,67] value="c"
    prelude[21]: Whitespace[67,68] value="\n"
```

## prints {"mode":"beautify"}: code

```
/* a comment */
a b c, /* a comment */
a b c,
/* a comment */
  a
  b
  c {
}

```

## prints {"mode":"copy"}: code

```
/* a comment */
a b c, /* a comment */
a b c,
/* a comment */
a b c
{}
```
