## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,8] semicolon[8,9] at-keyword[9,15|10,15] whitespace[15,16] ident[16,17] delim[17,18] ident[18,19] left-curly-bracket[19,20] delim[20,21] ident[21,22] left-curly-bracket[22,23] ident[23,28] colon[28,29] ident[29,32] right-curly-bracket[32,33] right-curly-bracket[33,34] at-keyword[34,40|35,40] whitespace[40,41] ident[41,42] left-curly-bracket[42,43] at-keyword[43,49|44,49] whitespace[49,50] ident[50,51] left-curly-bracket[51,52] delim[52,53] ident[53,54] left-curly-bracket[54,55] ident[55,60] colon[60,61] ident[61,65] right-curly-bracket[65,66] right-curly-bracket[66,67] right-curly-bracket[67,68] end=68
```

## parses: tree

```
Stylesheet[0,68]
  rules[0]: AtRule[0,8] name="layer" name[1,6]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,8] value="a"
  rules[1]: AtRule[9,34] name="layer" name[10,15] block[19,34]
    prelude[0]: Whitespace[15,16] value=" "
    prelude[1]: Ident[16,17] value="a"
    prelude[2]: Delim[17,18] value="."
    prelude[3]: Ident[18,19] value="c"
    rules: QualifiedRule[20,33] block[22,33]
      prelude[0]: Delim[20,21] value="."
      prelude[1]: Ident[21,22] value="x"
      declarations: Declaration[23,32] name="color" name[23,28] value[29,32]
        value: Ident[29,32] value="red"
  rules[2]: AtRule[34,68] name="layer" name[35,40] block[42,68]
    prelude[0]: Whitespace[40,41] value=" "
    prelude[1]: Ident[41,42] value="a"
    rules: AtRule[43,67] name="layer" name[44,49] block[51,67]
      prelude[0]: Whitespace[49,50] value=" "
      prelude[1]: Ident[50,51] value="d"
      rules: QualifiedRule[52,66] block[54,66]
        prelude[0]: Delim[52,53] value="."
        prelude[1]: Ident[53,54] value="y"
        declarations: Declaration[55,65] name="color" name[55,60] value[61,65]
          value: Ident[61,65] value="blue"
```

## prints {"mode":"beautify"}: code

```
@layer a;
@layer a.c {
  .x {
    color: red;
  }
}
@layer a {
  @layer d {
    .y {
      color: blue;
    }
  }
}

```

## prints {"mode":"minify"}: code

```
@layer a;@layer a.c{.x{color:red}}@layer a{@layer d{.y{color:blue}}}
```

## prints {"mode":"copy"}: code

```
@layer a;@layer a.c{.x{color:red}}@layer a{@layer d{.y{color:blue}}}
```
