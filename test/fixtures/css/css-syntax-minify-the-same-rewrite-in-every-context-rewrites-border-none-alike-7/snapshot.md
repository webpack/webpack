## tokenizes: tokens

```
at-keyword[0,6|1,6] left-parenthesis[6,7] delim[7,8] ident[8,12] right-parenthesis[12,13] left-curly-bracket[13,14] delim[14,15] ident[15,16] left-curly-bracket[16,17] ident[17,23] colon[23,24] ident[24,28] right-curly-bracket[28,29] right-curly-bracket[29,30] end=30
```

## parses: tree

```
Stylesheet[0,30]
  rules: AtRule[0,30] name="scope" name[1,6] block[13,30]
    prelude: SimpleBlock[6,13] value="("
      value[0]: Delim[7,8] value="."
      value[1]: Ident[8,12] value="card"
    rules: QualifiedRule[14,29] block[16,29]
      prelude[0]: Delim[14,15] value="."
      prelude[1]: Ident[15,16] value="a"
      declarations: Declaration[17,28] name="border" name[17,23] value[24,28]
        value: Ident[24,28] value="none"
```

## prints {"mode":"beautify"}: code

```
@scope (.card) {
  .a {
    border: none;
  }
}

```

## prints {"mode":"minify"}: code

```
@scope(.card){.a{border:none}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@scope(.card){.a{border:none}}
```

## prints {"mode":"copy"}: code

```
@scope(.card){.a{border:none}}
```
