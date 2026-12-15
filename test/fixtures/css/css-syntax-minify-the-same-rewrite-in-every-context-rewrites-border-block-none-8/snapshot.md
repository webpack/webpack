## tokenizes: tokens

```
at-keyword[0,15|1,15] left-curly-bracket[15,16] delim[16,17] ident[17,18] left-curly-bracket[18,19] ident[19,31] colon[31,32] ident[32,36] right-curly-bracket[36,37] right-curly-bracket[37,38] end=38
```

## parses: tree

```
Stylesheet[0,38]
  rules: AtRule[0,38] name="starting-style" name[1,15] block[15,38]
    rules: QualifiedRule[16,37] block[18,37]
      prelude[0]: Delim[16,17] value="."
      prelude[1]: Ident[17,18] value="a"
      declarations: Declaration[19,36] name="border-block" name[19,31] value[32,36]
        value: Ident[32,36] value="none"
```

## prints {"mode":"beautify"}: code

```
@starting-style {
  .a {
    border-block: none;
  }
}

```

## prints {"mode":"minify"}: code

```
@starting-style{.a{border-block:none}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@starting-style{.a{border-block:none}}
```

## prints {"mode":"copy"}: code

```
@starting-style{.a{border-block:none}}
```
