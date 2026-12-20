## tokenizes: tokens

```
at-keyword[0,6|1,6] left-parenthesis[6,7] delim[7,8] ident[8,12] right-parenthesis[12,13] left-curly-bracket[13,14] delim[14,15] ident[15,16] left-curly-bracket[16,17] ident[17,28] colon[28,29] ident[29,33] right-curly-bracket[33,34] right-curly-bracket[34,35] end=35
```

## parses: tree

```
Stylesheet[0,35]
  rules: AtRule[0,35] name="scope" name[1,6] block[13,35]
    prelude: SimpleBlock[6,13] value="("
      value[0]: Delim[7,8] value="."
      value[1]: Ident[8,12] value="card"
    rules: QualifiedRule[14,34] block[16,34]
      prelude[0]: Delim[14,15] value="."
      prelude[1]: Ident[15,16] value="a"
      declarations: Declaration[17,33] name="column-rule" name[17,28] value[29,33]
        value: Ident[29,33] value="none"
```

## prints {"mode":"beautify"}: code

```
@scope (.card) {
  .a {
    column-rule: none;
  }
}

```

## prints {"mode":"minify"}: code

```
@scope(.card){.a{column-rule:none}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@scope(.card){.a{column-rule:none}}
```

## prints {"mode":"copy"}: code

```
@scope(.card){.a{column-rule:none}}
```
