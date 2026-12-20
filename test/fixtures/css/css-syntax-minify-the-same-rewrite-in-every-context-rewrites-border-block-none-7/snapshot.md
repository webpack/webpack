## tokenizes: tokens

```
at-keyword[0,6|1,6] left-parenthesis[6,7] delim[7,8] ident[8,12] right-parenthesis[12,13] left-curly-bracket[13,14] delim[14,15] ident[15,16] left-curly-bracket[16,17] ident[17,29] colon[29,30] ident[30,34] right-curly-bracket[34,35] right-curly-bracket[35,36] end=36
```

## parses: tree

```
Stylesheet[0,36]
  rules: AtRule[0,36] name="scope" name[1,6] block[13,36]
    prelude: SimpleBlock[6,13] value="("
      value[0]: Delim[7,8] value="."
      value[1]: Ident[8,12] value="card"
    rules: QualifiedRule[14,35] block[16,35]
      prelude[0]: Delim[14,15] value="."
      prelude[1]: Ident[15,16] value="a"
      declarations: Declaration[17,34] name="border-block" name[17,29] value[30,34]
        value: Ident[30,34] value="none"
```

## prints {"mode":"beautify"}: code

```
@scope (.card) {
  .a {
    border-block: none;
  }
}

```

## prints {"mode":"minify"}: code

```
@scope(.card){.a{border-block:none}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@scope(.card){.a{border-block:none}}
```

## prints {"mode":"copy"}: code

```
@scope(.card){.a{border-block:none}}
```
