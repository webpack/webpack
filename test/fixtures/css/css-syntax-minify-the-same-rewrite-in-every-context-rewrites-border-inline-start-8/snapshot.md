## tokenizes: tokens

```
at-keyword[0,15|1,15] left-curly-bracket[15,16] delim[16,17] ident[17,18] left-curly-bracket[18,19] ident[19,38] colon[38,39] ident[39,43] right-curly-bracket[43,44] right-curly-bracket[44,45] end=45
```

## parses: tree

```
Stylesheet[0,45]
  rules: AtRule[0,45] name="starting-style" name[1,15] block[15,45]
    rules: QualifiedRule[16,44] block[18,44]
      prelude[0]: Delim[16,17] value="."
      prelude[1]: Ident[17,18] value="a"
      declarations: Declaration[19,43] name="border-inline-start" name[19,38] value[39,43]
        value: Ident[39,43] value="none"
```

## prints {"mode":"beautify"}: code

```
@starting-style {
  .a {
    border-inline-start: none;
  }
}

```

## prints {"mode":"minify"}: code

```
@starting-style{.a{border-inline-start:none}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@starting-style{.a{border-inline-start:none}}
```

## prints {"mode":"copy"}: code

```
@starting-style{.a{border-inline-start:none}}
```
