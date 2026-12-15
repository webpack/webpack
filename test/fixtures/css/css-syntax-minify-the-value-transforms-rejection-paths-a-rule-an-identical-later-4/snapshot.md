## tokenizes: tokens

```
at-keyword[0,6|1,6] left-curly-bracket[6,7] delim[7,8] ident[8,9] left-curly-bracket[9,10] ident[10,11] colon[11,12] ident[12,15] right-curly-bracket[15,16] delim[16,17] ident[17,18] left-curly-bracket[18,19] ident[19,20] colon[20,21] number[21,22]integer right-curly-bracket[22,23] delim[23,24] ident[24,25] left-curly-bracket[25,26] ident[26,27] colon[27,28] ident[28,31] right-curly-bracket[31,32] right-curly-bracket[32,33] end=33
```

## parses: tree

```
Stylesheet[0,33]
  rules: AtRule[0,33] name="layer" name[1,6] block[6,33]
    rules[0]: QualifiedRule[7,16] block[9,16]
      prelude[0]: Delim[7,8] value="."
      prelude[1]: Ident[8,9] value="a"
      declarations: Declaration[10,15] name="c" name[10,11] value[12,15]
        value: Ident[12,15] value="red"
    rules[1]: QualifiedRule[16,23] block[18,23]
      prelude[0]: Delim[16,17] value="."
      prelude[1]: Ident[17,18] value="x"
      declarations: Declaration[19,22] name="y" name[19,20] value[21,22]
        value: Number[21,22] value=1 integer value[21,22]
    rules[2]: QualifiedRule[23,32] block[25,32]
      prelude[0]: Delim[23,24] value="."
      prelude[1]: Ident[24,25] value="a"
      declarations: Declaration[26,31] name="c" name[26,27] value[28,31]
        value: Ident[28,31] value="red"
```

## prints {"mode":"beautify"}: code

```
@layer {
  .a {
    c: red;
  }
  .x {
    y: 1;
  }
  .a {
    c: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@layer{.x{y:1}.a{c:red}}
```

## prints {"mode":"copy"}: code

```
@layer{.a{c:red}.x{y:1}.a{c:red}}
```
