## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] right-curly-bracket[3,4] whitespace[4,5] comment[5,20|7,18|5,7]/* whitespace[20,21] ident[21,22] whitespace[22,23] left-curly-bracket[23,24] right-curly-bracket[24,25] whitespace[25,26] comment[26,41|28,39|26,28]/* whitespace[41,42] ident[42,43] whitespace[43,44] comment[44,59|46,57|44,46]/* whitespace[59,60] left-curly-bracket[60,61] right-curly-bracket[61,62] whitespace[62,63] ident[63,64] whitespace[64,65] left-curly-bracket[65,66] right-curly-bracket[66,67] end=67
```

## parses: tree

```
Stylesheet[0,67]
  rules[0]: QualifiedRule[0,4] block[2,4]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
  rules[1]: QualifiedRule[21,25] block[23,25]
    prelude[0]: Ident[21,22] value="a"
    prelude[1]: Whitespace[22,23] value=" "
  rules[2]: QualifiedRule[42,62] block[60,62]
    prelude[0]: Ident[42,43] value="a"
    prelude[1]: Whitespace[43,44] value="\n"
    prelude[2]: Whitespace[59,60] value=" "
  rules[3]: QualifiedRule[63,67] block[65,67]
    prelude[0]: Ident[63,64] value="a"
    prelude[1]: Whitespace[64,65] value="\n"
```

## prints {"mode":"beautify"}: code

```
a {
}
/* a comment */
a {
} /* a comment */
a
/* a comment */ {
}
a {
}

```

## prints {"mode":"copy"}: code

```
a {}
/* a comment */
a {} /* a comment */
a
/* a comment */ {}
a
{}
```
