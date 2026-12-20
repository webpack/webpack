## tokenizes: tokens

```
at-keyword[0,7|1,7] whitespace[7,8] left-curly-bracket[8,9] whitespace[9,10] delim[10,11] ident[11,12] whitespace[12,13] left-curly-bracket[13,14] whitespace[14,15] ident[15,16] colon[16,17] whitespace[17,18] ident[18,19] semicolon[19,20] whitespace[20,21] right-curly-bracket[21,22] whitespace[22,23] delim[23,24] ident[24,25] whitespace[25,26] left-curly-bracket[26,27] whitespace[27,28] ident[28,29] colon[29,30] whitespace[30,31] ident[31,32] whitespace[32,33] right-curly-bracket[33,34] whitespace[34,35] right-curly-bracket[35,36] end=36
```

## parses: tree

```
Stylesheet[0,36]
  rules: AtRule[0,36] name="atrule" name[1,7] block[8,36]
    prelude: Whitespace[7,8] value=" "
    rules[0]: QualifiedRule[10,22] block[13,22]
      prelude[0]: Delim[10,11] value="."
      prelude[1]: Ident[11,12] value="a"
      prelude[2]: Whitespace[12,13] value=" "
      declarations: Declaration[15,19] name="p" name[15,16] value[18,19]
        value: Ident[18,19] value="v"
    rules[1]: QualifiedRule[23,34] block[26,34]
      prelude[0]: Delim[23,24] value="."
      prelude[1]: Ident[24,25] value="b"
      prelude[2]: Whitespace[25,26] value=" "
      declarations: Declaration[28,33] name="p" name[28,29] value[31,32]
        value: Ident[31,32] value="v"
```

## prints {"mode":"beautify"}: code

```
@atrule {
  .a {
    p: v;
  }
  .b {
    p: v;
  }
}

```

## prints {"mode":"minify"}: code

```
@atrule{.a,.b{p:v}}
```

## prints {"mode":"copy"}: code

```
@atrule { .a { p: v; } .b { p: v } }
```
