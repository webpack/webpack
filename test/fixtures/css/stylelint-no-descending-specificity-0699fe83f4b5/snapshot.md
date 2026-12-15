## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,5] whitespace[5,6] left-curly-bracket[6,7] whitespace[7,8] ident[8,13] colon[13,14] whitespace[14,15] ident[15,18] semicolon[18,19] whitespace[19,20] right-curly-bracket[20,21] whitespace[21,22] right-curly-bracket[22,23] whitespace[23,24] ident[24,25] whitespace[25,26] delim[26,27] whitespace[27,28] ident[28,29] whitespace[29,30] left-curly-bracket[30,31] whitespace[31,32] ident[32,37] colon[37,38] whitespace[38,39] ident[39,42] semicolon[42,43] whitespace[43,44] right-curly-bracket[44,45] end=45
```

## parses: tree

```
Stylesheet[0,45]
  rules[0]: QualifiedRule[0,23] block[2,23]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    rules: QualifiedRule[4,21] block[6,21]
      prelude[0]: Ident[4,5] value="b"
      prelude[1]: Whitespace[5,6] value=" "
      declarations: Declaration[8,18] name="color" name[8,13] value[15,18]
        value: Ident[15,18] value="red"
  rules[1]: QualifiedRule[24,45] block[30,45]
    prelude[0]: Ident[24,25] value="c"
    prelude[1]: Whitespace[25,26] value=" "
    prelude[2]: Delim[26,27] value="+"
    prelude[3]: Whitespace[27,28] value=" "
    prelude[4]: Ident[28,29] value="b"
    prelude[5]: Whitespace[29,30] value=" "
    declarations: Declaration[32,42] name="color" name[32,37] value[39,42]
      value: Ident[39,42] value="red"
```

## prints {"mode":"beautify"}: code

```
a {
  b {
    color: red;
  }
}
c + b {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
a{b{color:red}}c+b{color:red}
```

## prints {"mode":"copy"}: code

```
a { b { color: red; } } c + b { color: red; }
```
