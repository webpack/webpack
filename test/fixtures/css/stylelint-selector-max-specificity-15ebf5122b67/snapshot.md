## tokenizes: tokens

```
comment[0,15|2,13|0,2]/* whitespace[15,16] delim[16,17] ident[17,19] whitespace[19,20] delim[20,21] ident[21,23] comma[23,24] whitespace[24,25] comment[25,40|27,38|25,27]/* whitespace[40,41] delim[41,42] ident[42,44] whitespace[44,45] delim[45,46] ident[46,48] comma[48,49] whitespace[49,50] comment[50,65|52,63|50,52]/* whitespace[65,66] delim[66,67] ident[67,69] whitespace[69,70] delim[70,71] ident[71,73] whitespace[73,74] left-curly-bracket[74,75] right-curly-bracket[75,76] end=76
```

## parses: tree

```
Stylesheet[15,76]
  rules: QualifiedRule[16,76] block[74,76]
    prelude[0]: Delim[16,17] value="."
    prelude[1]: Ident[17,19] value="ab"
    prelude[2]: Whitespace[19,20] value=" "
    prelude[3]: Delim[20,21] value="."
    prelude[4]: Ident[21,23] value="ab"
    prelude[5]: Comma[23,24] value=","
    prelude[6]: Whitespace[24,25] value=" "
    prelude[7]: Whitespace[40,41] value="\n"
    prelude[8]: Delim[41,42] value="."
    prelude[9]: Ident[42,44] value="ab"
    prelude[10]: Whitespace[44,45] value=" "
    prelude[11]: Delim[45,46] value="."
    prelude[12]: Ident[46,48] value="ab"
    prelude[13]: Comma[48,49] value=","
    prelude[14]: Whitespace[49,50] value="\n"
    prelude[15]: Whitespace[65,66] value="\n"
    prelude[16]: Delim[66,67] value="."
    prelude[17]: Ident[67,69] value="ab"
    prelude[18]: Whitespace[69,70] value=" "
    prelude[19]: Delim[70,71] value="."
    prelude[20]: Ident[71,73] value="ab"
    prelude[21]: Whitespace[73,74] value="\n"
```

## prints {"mode":"beautify"}: code

```
/* a comment */
.ab .ab, /* a comment */
.ab .ab,
/* a comment */
  .ab
  .ab {
}

```

## prints {"mode":"copy"}: code

```
/* a comment */
.ab .ab, /* a comment */
.ab .ab,
/* a comment */
.ab .ab
{}
```
