## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,8] comma[8,9] ident[9,10] semicolon[10,11] at-keyword[11,17|12,17] whitespace[17,18] ident[18,19] left-curly-bracket[19,20] delim[20,21] ident[21,22] left-curly-bracket[22,23] ident[23,28] colon[28,29] ident[29,32] right-curly-bracket[32,33] right-curly-bracket[33,34] at-keyword[34,40|35,40] whitespace[40,41] ident[41,42] left-curly-bracket[42,43] delim[43,44] ident[44,45] left-curly-bracket[45,46] ident[46,51] colon[51,52] ident[52,56] right-curly-bracket[56,57] right-curly-bracket[57,58] end=58
```

## parses: tree

```
Stylesheet[0,58]
  rules[0]: AtRule[0,10] name="layer" name[1,6]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,8] value="a"
    prelude[2]: Comma[8,9] value=","
    prelude[3]: Ident[9,10] value="b"
  rules[1]: AtRule[11,34] name="layer" name[12,17] block[19,34]
    prelude[0]: Whitespace[17,18] value=" "
    prelude[1]: Ident[18,19] value="b"
    rules: QualifiedRule[20,33] block[22,33]
      prelude[0]: Delim[20,21] value="."
      prelude[1]: Ident[21,22] value="x"
      declarations: Declaration[23,32] name="color" name[23,28] value[29,32]
        value: Ident[29,32] value="red"
  rules[2]: AtRule[34,58] name="layer" name[35,40] block[42,58]
    prelude[0]: Whitespace[40,41] value=" "
    prelude[1]: Ident[41,42] value="a"
    rules: QualifiedRule[43,57] block[45,57]
      prelude[0]: Delim[43,44] value="."
      prelude[1]: Ident[44,45] value="y"
      declarations: Declaration[46,56] name="color" name[46,51] value[52,56]
        value: Ident[52,56] value="blue"
```

## prints {"mode":"beautify"}: code

```
@layer a, b;
@layer b {
  .x {
    color: red;
  }
}
@layer a {
  .y {
    color: blue;
  }
}

```

## prints {"mode":"minify"}: code

```
@layer a,b;@layer b{.x{color:red}}@layer a{.y{color:blue}}
```

## prints {"mode":"copy"}: code

```
@layer a,b;@layer b{.x{color:red}}@layer a{.y{color:blue}}
```
