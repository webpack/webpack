## tokenizes: tokens

```
comment[0,15|2,13|0,2]/* whitespace[15,16] colon[16,17] ident[17,31] comma[31,32] whitespace[32,33] comment[33,48|35,46|33,35]/* whitespace[48,49] colon[49,50] ident[50,64] comma[64,65] whitespace[65,66] comment[66,81|68,79|66,68]/* whitespace[81,82] colon[82,83] ident[83,97] whitespace[97,98] left-curly-bracket[98,99] right-curly-bracket[99,100] end=100
```

## parses: tree

```
Stylesheet[15,100]
  rules: QualifiedRule[16,100] block[98,100]
    prelude[0]: Colon[16,17] value=":"
    prelude[1]: Ident[17,31] value="-ms-fullscreen"
    prelude[2]: Comma[31,32] value=","
    prelude[3]: Whitespace[32,33] value=" "
    prelude[4]: Whitespace[48,49] value="\n"
    prelude[5]: Colon[49,50] value=":"
    prelude[6]: Ident[50,64] value="-ms-fullscreen"
    prelude[7]: Comma[64,65] value=","
    prelude[8]: Whitespace[65,66] value="\n"
    prelude[9]: Whitespace[81,82] value="\n"
    prelude[10]: Colon[82,83] value=":"
    prelude[11]: Ident[83,97] value="-ms-fullscreen"
    prelude[12]: Whitespace[97,98] value="\n"
```

## prints {"mode":"beautify"}: code

```
/* a comment */
:-ms-fullscreen, /* a comment */
:-ms-fullscreen,
/* a comment */
:-ms-fullscreen {
}

```

## prints {"mode":"copy"}: code

```
/* a comment */
:-ms-fullscreen, /* a comment */
:-ms-fullscreen,
/* a comment */
:-ms-fullscreen
{}
```
