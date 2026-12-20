## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,13] left-curly-bracket[13,14] ident[14,15] left-curly-bracket[15,16] ident[16,27] colon[27,28] ident[28,32] right-curly-bracket[32,33] right-curly-bracket[33,34] end=34
```

## parses: tree

```
Stylesheet[0,34]
  rules: AtRule[0,34] name="media" name[1,6] block[13,34]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,13] value="screen"
    rules: QualifiedRule[14,33] block[15,33]
      prelude: Ident[14,15] value="a"
      declarations: Declaration[16,32] name="user-select" name[16,27] value[28,32]
        value: Ident[28,32] value="none"
```

## prints {"mode":"beautify"}: code

```
@media screen {
  a {
    user-select: none;
  }
}

```

## prints {"mode":"minify"}: code

```
@media screen{a{user-select:none}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 40"]}}: code

```
@media screen{a{-webkit-user-select:none;user-select:none}}
```

## prints {"mode":"copy"}: code

```
@media screen{a{user-select:none}}
```
