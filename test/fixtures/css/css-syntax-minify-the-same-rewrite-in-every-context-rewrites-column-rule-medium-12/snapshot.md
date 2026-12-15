## tokenizes: tokens

```
at-keyword[0,15|1,15] left-curly-bracket[15,16] delim[16,17] ident[17,18] left-curly-bracket[18,19] ident[19,30] colon[30,31] ident[31,37] whitespace[37,38] ident[38,42] right-curly-bracket[42,43] right-curly-bracket[43,44] end=44
```

## parses: tree

```
Stylesheet[0,44]
  rules: AtRule[0,44] name="starting-style" name[1,15] block[15,44]
    rules: QualifiedRule[16,43] block[18,43]
      prelude[0]: Delim[16,17] value="."
      prelude[1]: Ident[17,18] value="a"
      declarations: Declaration[19,42] name="column-rule" name[19,30] value[31,42]
        value[0]: Ident[31,37] value="medium"
        value[1]: Whitespace[37,38] value=" "
        value[2]: Ident[38,42] value="none"
```

## prints {"mode":"beautify"}: code

```
@starting-style {
  .a {
    column-rule: medium none;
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
@starting-style{.a{column-rule:medium none}}
```
