## tokenizes: tokens

```
at-keyword[0,15|1,15] left-curly-bracket[15,16] delim[16,17] ident[17,18] left-curly-bracket[18,19] ident[19,26] colon[26,27] ident[27,31] right-curly-bracket[31,32] right-curly-bracket[32,33] end=33
```

## parses: tree

```
Stylesheet[0,33]
  rules: AtRule[0,33] name="starting-style" name[1,15] block[15,33]
    rules: QualifiedRule[16,32] block[18,32]
      prelude[0]: Delim[16,17] value="."
      prelude[1]: Ident[17,18] value="a"
      declarations: Declaration[19,31] name="outline" name[19,26] value[27,31]
        value: Ident[27,31] value="none"
```

## prints {"mode":"beautify"}: code

```
@starting-style {
  .a {
    outline: none;
  }
}

```

## prints {"mode":"minify"}: code

```
@starting-style{.a{outline:none}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@starting-style{.a{outline:none}}
```

## prints {"mode":"copy"}: code

```
@starting-style{.a{outline:none}}
```
