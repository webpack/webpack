## tokenizes: tokens

```
ident[0,1] comma[1,2] whitespace[2,3] ident[3,4] whitespace[4,5] left-curly-bracket[5,6] right-curly-bracket[6,7] whitespace[7,8] comment[8,23|10,21|8,10]/* whitespace[23,24] ident[24,25] comma[25,26] whitespace[26,27] comment[27,42|29,40|27,29]/* whitespace[42,43] ident[43,44] comma[44,45] whitespace[45,46] comment[46,61|48,59|46,48]/* whitespace[61,62] ident[62,63] whitespace[63,64] left-curly-bracket[64,65] right-curly-bracket[65,66] end=66
```

## parses: tree

```
Stylesheet[0,66]
  rules[0]: QualifiedRule[0,7] block[5,7]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Comma[1,2] value=","
    prelude[2]: Whitespace[2,3] value=" "
    prelude[3]: Ident[3,4] value="b"
    prelude[4]: Whitespace[4,5] value=" "
  rules[1]: QualifiedRule[24,66] block[64,66]
    prelude[0]: Ident[24,25] value="a"
    prelude[1]: Comma[25,26] value=","
    prelude[2]: Whitespace[26,27] value=" "
    prelude[3]: Whitespace[42,43] value="\n"
    prelude[4]: Ident[43,44] value="a"
    prelude[5]: Comma[44,45] value=","
    prelude[6]: Whitespace[45,46] value="\n"
    prelude[7]: Whitespace[61,62] value="\n"
    prelude[8]: Ident[62,63] value="a"
    prelude[9]: Whitespace[63,64] value="\n"
```

## prints {"mode":"beautify"}: code

```
a,
b {
}
/* a comment */
a, /* a comment */
a,
/* a comment */
a {
}

```

## prints {"mode":"copy"}: code

```
a, b {}
/* a comment */
a, /* a comment */
a,
/* a comment */
a
{}
```
