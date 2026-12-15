## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,9] right-parenthesis[9,10] whitespace[10,11] left-curly-bracket[11,12] whitespace[12,13] ident[13,14] whitespace[14,15] left-curly-bracket[15,16] whitespace[16,17] ident[17,22] colon[22,23] whitespace[23,24] ident[24,27] semicolon[27,28] whitespace[28,29] right-curly-bracket[29,30] whitespace[30,31] right-curly-bracket[31,32] end=32
```

## parses: tree

```
Stylesheet[0,32]
  rules: AtRule[0,32] name="scope" name[1,6] block[11,32]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,10] value="("
      value: Ident[8,9] value="a"
    prelude[2]: Whitespace[10,11] value=" "
    rules: QualifiedRule[13,30] block[15,30]
      prelude[0]: Ident[13,14] value="a"
      prelude[1]: Whitespace[14,15] value=" "
      declarations: Declaration[17,27] name="color" name[17,22] value[24,27]
        value: Ident[24,27] value="red"
```

## prints {"mode":"beautify"}: code

```
@scope (a) {
  a {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@scope(a){a{color:red}}
```

## prints {"mode":"copy"}: code

```
@scope (a) { a { color: red; } }
```
