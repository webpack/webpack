## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,8] semicolon[8,9] at-keyword[9,15|10,15] whitespace[15,16] ident[16,17] semicolon[17,18] at-keyword[18,24|19,24] whitespace[24,25] ident[25,26] left-curly-bracket[26,27] delim[27,28] ident[28,29] left-curly-bracket[29,30] ident[30,35] colon[35,36] ident[36,39] right-curly-bracket[39,40] right-curly-bracket[40,41] at-keyword[41,47|42,47] whitespace[47,48] ident[48,49] left-curly-bracket[49,50] delim[50,51] ident[51,52] left-curly-bracket[52,53] ident[53,58] colon[58,59] ident[59,63] right-curly-bracket[63,64] right-curly-bracket[64,65] at-keyword[65,71|66,71] whitespace[71,72] ident[72,73] left-curly-bracket[73,74] delim[74,75] ident[75,76] left-curly-bracket[76,77] ident[77,82] colon[82,83] ident[83,86] right-curly-bracket[86,87] right-curly-bracket[87,88] end=88
```

## parses: tree

```
Stylesheet[0,88]
  rules[0]: AtRule[0,8] name="layer" name[1,6]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,8] value="a"
  rules[1]: AtRule[9,17] name="layer" name[10,15]
    prelude[0]: Whitespace[15,16] value=" "
    prelude[1]: Ident[16,17] value="b"
  rules[2]: AtRule[18,41] name="layer" name[19,24] block[26,41]
    prelude[0]: Whitespace[24,25] value=" "
    prelude[1]: Ident[25,26] value="c"
    rules: QualifiedRule[27,40] block[29,40]
      prelude[0]: Delim[27,28] value="."
      prelude[1]: Ident[28,29] value="z"
      declarations: Declaration[30,39] name="color" name[30,35] value[36,39]
        value: Ident[36,39] value="red"
  rules[3]: AtRule[41,65] name="layer" name[42,47] block[49,65]
    prelude[0]: Whitespace[47,48] value=" "
    prelude[1]: Ident[48,49] value="b"
    rules: QualifiedRule[50,64] block[52,64]
      prelude[0]: Delim[50,51] value="."
      prelude[1]: Ident[51,52] value="y"
      declarations: Declaration[53,63] name="color" name[53,58] value[59,63]
        value: Ident[59,63] value="blue"
  rules[4]: AtRule[65,88] name="layer" name[66,71] block[73,88]
    prelude[0]: Whitespace[71,72] value=" "
    prelude[1]: Ident[72,73] value="a"
    rules: QualifiedRule[74,87] block[76,87]
      prelude[0]: Delim[74,75] value="."
      prelude[1]: Ident[75,76] value="x"
      declarations: Declaration[77,86] name="color" name[77,82] value[83,86]
        value: Ident[83,86] value="red"
```

## prints {"mode":"beautify"}: code

```
@layer a;
@layer b;
@layer c {
  .z {
    color: red;
  }
}
@layer b {
  .y {
    color: blue;
  }
}
@layer a {
  .x {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@layer a{.x{color:red}}@layer b{.y{color:blue}}@layer c{.z{color:red}}
```

## prints {"mode":"copy"}: code

```
@layer a;@layer b;@layer c{.z{color:red}}@layer b{.y{color:blue}}@layer a{.x{color:red}}
```
