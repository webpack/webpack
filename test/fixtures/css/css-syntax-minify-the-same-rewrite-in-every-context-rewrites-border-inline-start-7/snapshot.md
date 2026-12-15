## tokenizes: tokens

```
at-keyword[0,6|1,6] left-parenthesis[6,7] delim[7,8] ident[8,12] right-parenthesis[12,13] left-curly-bracket[13,14] delim[14,15] ident[15,16] left-curly-bracket[16,17] ident[17,36] colon[36,37] ident[37,41] right-curly-bracket[41,42] right-curly-bracket[42,43] end=43
```

## parses: tree

```
Stylesheet[0,43]
  rules: AtRule[0,43] name="scope" name[1,6] block[13,43]
    prelude: SimpleBlock[6,13] value="("
      value[0]: Delim[7,8] value="."
      value[1]: Ident[8,12] value="card"
    rules: QualifiedRule[14,42] block[16,42]
      prelude[0]: Delim[14,15] value="."
      prelude[1]: Ident[15,16] value="a"
      declarations: Declaration[17,41] name="border-inline-start" name[17,36] value[37,41]
        value: Ident[37,41] value="none"
```

## prints {"mode":"beautify"}: code

```
@scope (.card) {
  .a {
    border-inline-start: none;
  }
}

```

## prints {"mode":"minify"}: code

```
@scope(.card){.a{border-inline-start:none}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@scope(.card){.a{border-inline-start:none}}
```

## prints {"mode":"copy"}: code

```
@scope(.card){.a{border-inline-start:none}}
```
