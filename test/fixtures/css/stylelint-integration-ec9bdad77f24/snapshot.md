## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,13] right-parenthesis[13,14] whitespace[14,15] left-curly-bracket[15,16] whitespace[16,17] ident[17,18] whitespace[18,19] left-curly-bracket[19,20] whitespace[20,21] ident[21,26] colon[26,27] whitespace[27,28] ident[28,31] semicolon[31,32] whitespace[32,33] right-curly-bracket[33,34] whitespace[34,35] right-curly-bracket[35,36] end=36
```

## parses: tree

```
Stylesheet[0,36]
  rules: AtRule[0,36] name="media" name[1,6] block[15,36]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,14] value="("
      value: Ident[8,13] value="--qux"
    prelude[2]: Whitespace[14,15] value=" "
    rules: QualifiedRule[17,34] block[19,34]
      prelude[0]: Ident[17,18] value="a"
      prelude[1]: Whitespace[18,19] value=" "
      declarations: Declaration[21,31] name="color" name[21,26] value[28,31]
        value: Ident[28,31] value="red"
```

## prints {"mode":"beautify"}: code

```
@media (--qux) {
  a {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@media (--qux){a{color:red}}
```

## prints {"mode":"copy"}: code

```
@media (--qux) { a { color: red; } }
```
