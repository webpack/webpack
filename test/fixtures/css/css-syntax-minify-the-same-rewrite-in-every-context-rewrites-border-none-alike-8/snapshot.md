## tokenizes: tokens

```
at-keyword[0,15|1,15] left-curly-bracket[15,16] delim[16,17] ident[17,18] left-curly-bracket[18,19] ident[19,25] colon[25,26] ident[26,30] right-curly-bracket[30,31] right-curly-bracket[31,32] end=32
```

## parses: tree

```
Stylesheet[0,32]
  rules: AtRule[0,32] name="starting-style" name[1,15] block[15,32]
    rules: QualifiedRule[16,31] block[18,31]
      prelude[0]: Delim[16,17] value="."
      prelude[1]: Ident[17,18] value="a"
      declarations: Declaration[19,30] name="border" name[19,25] value[26,30]
        value: Ident[26,30] value="none"
```

## prints {"mode":"beautify"}: code

```
@starting-style {
  .a {
    border: none;
  }
}

```

## prints {"mode":"minify"}: code

```
@starting-style{.a{border:none}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@starting-style{.a{border:none}}
```

## prints {"mode":"copy"}: code

```
@starting-style{.a{border:none}}
```
