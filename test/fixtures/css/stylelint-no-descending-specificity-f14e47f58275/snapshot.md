## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] delim[4,5] whitespace[5,6] delim[6,7] whitespace[7,8] ident[8,9] whitespace[9,10] left-curly-bracket[10,11] whitespace[11,12] ident[12,17] colon[17,18] whitespace[18,19] ident[19,22] semicolon[22,23] whitespace[23,24] right-curly-bracket[24,25] whitespace[25,26] right-curly-bracket[26,27] whitespace[27,28] ident[28,29] whitespace[29,30] left-curly-bracket[30,31] whitespace[31,32] ident[32,37] colon[37,38] whitespace[38,39] ident[39,42] semicolon[42,43] whitespace[43,44] right-curly-bracket[44,45] end=45
```

## parses: tree

```
Stylesheet[0,45]
  rules[0]: QualifiedRule[0,27] block[2,27]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    rules: QualifiedRule[4,25] block[10,25]
      prelude[0]: Delim[4,5] value="&"
      prelude[1]: Whitespace[5,6] value=" "
      prelude[2]: Delim[6,7] value=">"
      prelude[3]: Whitespace[7,8] value=" "
      prelude[4]: Ident[8,9] value="b"
      prelude[5]: Whitespace[9,10] value=" "
      declarations: Declaration[12,22] name="color" name[12,17] value[19,22]
        value: Ident[19,22] value="red"
  rules[1]: QualifiedRule[28,45] block[30,45]
    prelude[0]: Ident[28,29] value="b"
    prelude[1]: Whitespace[29,30] value=" "
    declarations: Declaration[32,42] name="color" name[32,37] value[39,42]
      value: Ident[39,42] value="red"
```

## prints {"mode":"beautify"}: code

```
a {
  & > b {
    color: red;
  }
}
b {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
a{&>b{color:red}}b{color:red}
```

## prints {"mode":"copy"}: code

```
a { & > b { color: red; } } b { color: red; }
```
