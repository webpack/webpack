## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,13] left-curly-bracket[13,14] ident[14,15] left-curly-bracket[15,16] ident[16,27] colon[27,28] ident[28,32] right-curly-bracket[32,33] right-curly-bracket[33,34] at-keyword[34,40|35,40] whitespace[40,41] ident[41,47] left-curly-bracket[47,48] ident[48,49] left-curly-bracket[49,50] ident[50,55] colon[55,56] ident[56,59] right-curly-bracket[59,60] right-curly-bracket[60,61] end=61
```

## parses: tree

```
Stylesheet[0,61]
  rules[0]: AtRule[0,34] name="media" name[1,6] block[13,34]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,13] value="screen"
    rules: QualifiedRule[14,33] block[15,33]
      prelude: Ident[14,15] value="a"
      declarations: Declaration[16,32] name="user-select" name[16,27] value[28,32]
        value: Ident[28,32] value="none"
  rules[1]: AtRule[34,61] name="media" name[35,40] block[47,61]
    prelude[0]: Whitespace[40,41] value=" "
    prelude[1]: Ident[41,47] value="screen"
    rules: QualifiedRule[48,60] block[49,60]
      prelude: Ident[48,49] value="b"
      declarations: Declaration[50,59] name="color" name[50,55] value[56,59]
        value: Ident[56,59] value="red"
```

## prints {"mode":"beautify"}: code

```
@media screen {
  a {
    user-select: none;
  }
}
@media screen {
  b {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@media screen{a{user-select:none}b{color:red}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 40"]}}: code

```
@media screen{a{-webkit-user-select:none;user-select:none}b{color:red}}
```

## prints {"mode":"copy"}: code

```
@media screen{a{user-select:none}}@media screen{b{color:red}}
```
