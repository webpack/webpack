## tokenizes: tokens

```
comment[0,15|2,13|0,2]/* whitespace[15,16] ident[16,23] comma[23,24] whitespace[24,25] comment[25,40|27,38|25,27]/* whitespace[40,41] ident[41,48] comma[48,49] whitespace[49,50] comment[50,65|52,63|50,52]/* whitespace[65,66] ident[66,73] whitespace[73,74] left-curly-bracket[74,75] right-curly-bracket[75,76] end=76
```

## parses: tree

```
Stylesheet[15,76]
  rules: QualifiedRule[16,76] block[74,76]
    prelude[0]: Ident[16,23] value="unknown"
    prelude[1]: Comma[23,24] value=","
    prelude[2]: Whitespace[24,25] value=" "
    prelude[3]: Whitespace[40,41] value="\n"
    prelude[4]: Ident[41,48] value="unknown"
    prelude[5]: Comma[48,49] value=","
    prelude[6]: Whitespace[49,50] value="\n"
    prelude[7]: Whitespace[65,66] value="\n"
    prelude[8]: Ident[66,73] value="unknown"
    prelude[9]: Whitespace[73,74] value="\n"
```

## prints {"mode":"beautify"}: code

```
/* a comment */
unknown, /* a comment */
unknown,
/* a comment */
unknown {
}

```

## prints {"mode":"copy"}: code

```
/* a comment */
unknown, /* a comment */
unknown,
/* a comment */
unknown
{}
```
