## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,17] right-parenthesis[17,18] whitespace[18,19] left-curly-bracket[19,20] whitespace[20,21] ident[21,22] whitespace[22,23] left-curly-bracket[23,24] whitespace[24,25] ident[25,30] colon[30,31] whitespace[31,32] ident[32,35] semicolon[35,36] whitespace[36,37] right-curly-bracket[37,38] whitespace[38,39] right-curly-bracket[39,40] end=40
```

## parses: tree

```
Stylesheet[0,40]
  rules: AtRule[0,40] name="media" name[1,6] block[19,40]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,18] value="("
      value: Ident[8,17] value="--unknown"
    prelude[2]: Whitespace[18,19] value=" "
    rules: QualifiedRule[21,38] block[23,38]
      prelude[0]: Ident[21,22] value="a"
      prelude[1]: Whitespace[22,23] value=" "
      declarations: Declaration[25,35] name="color" name[25,30] value[32,35]
        value: Ident[32,35] value="red"
```

## prints {"mode":"beautify"}: code

```
@media (--unknown) {
  a {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@media (--unknown){a{color:red}}
```

## prints {"mode":"copy"}: code

```
@media (--unknown) { a { color: red; } }
```
