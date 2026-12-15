## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,8] semicolon[8,9] delim[9,10] ident[10,11] left-curly-bracket[11,12] ident[12,17] colon[17,18] ident[18,21] right-curly-bracket[21,22] at-keyword[22,28|23,28] whitespace[28,29] ident[29,30] left-curly-bracket[30,31] delim[31,32] ident[32,33] left-curly-bracket[33,34] ident[34,39] colon[39,40] ident[40,44] right-curly-bracket[44,45] right-curly-bracket[45,46] end=46
```

## parses: tree

```
Stylesheet[0,46]
  rules[0]: AtRule[0,8] name="layer" name[1,6]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,8] value="a"
  rules[1]: QualifiedRule[9,22] block[11,22]
    prelude[0]: Delim[9,10] value="."
    prelude[1]: Ident[10,11] value="u"
    declarations: Declaration[12,21] name="color" name[12,17] value[18,21]
      value: Ident[18,21] value="red"
  rules[2]: AtRule[22,46] name="layer" name[23,28] block[30,46]
    prelude[0]: Whitespace[28,29] value=" "
    prelude[1]: Ident[29,30] value="a"
    rules: QualifiedRule[31,45] block[33,45]
      prelude[0]: Delim[31,32] value="."
      prelude[1]: Ident[32,33] value="y"
      declarations: Declaration[34,44] name="color" name[34,39] value[40,44]
        value: Ident[40,44] value="blue"
```

## prints {"mode":"beautify"}: code

```
@layer a;
.u {
  color: red;
}
@layer a {
  .y {
    color: blue;
  }
}

```

## prints {"mode":"minify"}: code

```
@layer a{.y{color:blue}}.u{color:red}
```

## prints {"mode":"copy"}: code

```
@layer a;.u{color:red}@layer a{.y{color:blue}}
```
