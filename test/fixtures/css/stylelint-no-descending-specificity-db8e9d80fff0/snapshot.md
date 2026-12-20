## tokenizes: tokens

```
delim[0,1] ident[1,2] whitespace[2,3] delim[3,4] ident[4,5] whitespace[5,6] delim[6,7] ident[7,8] whitespace[8,9] left-curly-bracket[9,10] whitespace[10,11] ident[11,16] colon[16,17] whitespace[17,18] ident[18,21] semicolon[21,22] whitespace[22,23] right-curly-bracket[23,24] whitespace[24,25] delim[25,26] ident[26,27] whitespace[27,28] delim[28,29] ident[29,30] whitespace[30,31] left-curly-bracket[31,32] whitespace[32,33] ident[33,38] colon[38,39] whitespace[39,40] ident[40,43] semicolon[43,44] whitespace[44,45] right-curly-bracket[45,46] whitespace[46,47] delim[47,48] ident[48,49] whitespace[49,50] left-curly-bracket[50,51] whitespace[51,52] ident[52,57] colon[57,58] whitespace[58,59] ident[59,62] semicolon[62,63] whitespace[63,64] right-curly-bracket[64,65] end=65
```

## parses: tree

```
Stylesheet[0,65]
  rules[0]: QualifiedRule[0,24] block[9,24]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    prelude[2]: Whitespace[2,3] value=" "
    prelude[3]: Delim[3,4] value="."
    prelude[4]: Ident[4,5] value="b"
    prelude[5]: Whitespace[5,6] value=" "
    prelude[6]: Delim[6,7] value="."
    prelude[7]: Ident[7,8] value="c"
    prelude[8]: Whitespace[8,9] value=" "
    declarations: Declaration[11,21] name="color" name[11,16] value[18,21]
      value: Ident[18,21] value="red"
  rules[1]: QualifiedRule[25,46] block[31,46]
    prelude[0]: Delim[25,26] value="."
    prelude[1]: Ident[26,27] value="b"
    prelude[2]: Whitespace[27,28] value=" "
    prelude[3]: Delim[28,29] value="."
    prelude[4]: Ident[29,30] value="c"
    prelude[5]: Whitespace[30,31] value=" "
    declarations: Declaration[33,43] name="color" name[33,38] value[40,43]
      value: Ident[40,43] value="red"
  rules[2]: QualifiedRule[47,65] block[50,65]
    prelude[0]: Delim[47,48] value="."
    prelude[1]: Ident[48,49] value="c"
    prelude[2]: Whitespace[49,50] value=" "
    declarations: Declaration[52,62] name="color" name[52,57] value[59,62]
      value: Ident[59,62] value="red"
```

## prints {"mode":"beautify"}: code

```
.a .b .c {
  color: red;
}
.b .c {
  color: red;
}
.c {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
.a .b .c,.b .c,.c{color:red}
```

## prints {"mode":"copy"}: code

```
.a .b .c { color: red; } .b .c { color: red; } .c { color: red; }
```
