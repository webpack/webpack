## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,8] left-curly-bracket[8,9] delim[9,10] ident[10,11] left-curly-bracket[11,12] ident[12,17] colon[17,18] ident[18,21] right-curly-bracket[21,22] right-curly-bracket[22,23] at-keyword[23,29|24,29] whitespace[29,30] ident[30,31] left-curly-bracket[31,32] delim[32,33] ident[33,34] left-curly-bracket[34,35] ident[35,40] colon[40,41] ident[41,45] right-curly-bracket[45,46] right-curly-bracket[46,47] end=47
```

## parses: tree

```
Stylesheet[0,47]
  rules[0]: AtRule[0,23] name="layer" name[1,6] block[8,23]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,8] value="x"
    rules: QualifiedRule[9,22] block[11,22]
      prelude[0]: Delim[9,10] value="."
      prelude[1]: Ident[10,11] value="p"
      declarations: Declaration[12,21] name="color" name[12,17] value[18,21]
        value: Ident[18,21] value="red"
  rules[1]: AtRule[23,47] name="layer" name[24,29] block[31,47]
    prelude[0]: Whitespace[29,30] value=" "
    prelude[1]: Ident[30,31] value="x"
    rules: QualifiedRule[32,46] block[34,46]
      prelude[0]: Delim[32,33] value="."
      prelude[1]: Ident[33,34] value="q"
      declarations: Declaration[35,45] name="color" name[35,40] value[41,45]
        value: Ident[41,45] value="blue"
```

## prints {"mode":"beautify"}: code

```
@layer x {
  .p {
    color: red;
  }
}
@layer x {
  .q {
    color: blue;
  }
}

```

## prints {"mode":"minify"}: code

```
@layer x{.p{color:red}.q{color:blue}}
```

## prints {"mode":"minify","transforms":{"rewriteEscapes":false}}: code

```
@layer x{.p{color:red}.q{color:blue}}
```

## prints {"mode":"copy"}: code

```
@layer x{.p{color:red}}@layer x{.q{color:blue}}
```
