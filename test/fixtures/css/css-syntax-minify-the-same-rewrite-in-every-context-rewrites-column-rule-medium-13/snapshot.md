## tokenizes: tokens

```
at-keyword[0,15|1,15] left-curly-bracket[15,16] delim[16,17] ident[17,18] left-curly-bracket[18,19] ident[19,30] colon[30,31] ident[31,35] right-curly-bracket[35,36] right-curly-bracket[36,37] end=37
```

## parses: tree

```
Stylesheet[0,37]
  rules: AtRule[0,37] name="starting-style" name[1,15] block[15,37]
    rules: QualifiedRule[16,36] block[18,36]
      prelude[0]: Delim[16,17] value="."
      prelude[1]: Ident[17,18] value="a"
      declarations: Declaration[19,35] name="column-rule" name[19,30] value[31,35]
        value: Ident[31,35] value="none"
```

## prints {"mode":"beautify"}: code

```
@starting-style {
  .a {
    column-rule: none;
  }
}

```

## prints {"mode":"minify"}: code

```
@starting-style{.a{column-rule:none}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@starting-style{.a{column-rule:none}}
```

## prints {"mode":"copy"}: code

```
@starting-style{.a{column-rule:none}}
```
