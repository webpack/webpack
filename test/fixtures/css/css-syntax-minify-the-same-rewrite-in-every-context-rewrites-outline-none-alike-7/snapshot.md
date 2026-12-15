## tokenizes: tokens

```
at-keyword[0,6|1,6] left-parenthesis[6,7] delim[7,8] ident[8,12] right-parenthesis[12,13] left-curly-bracket[13,14] delim[14,15] ident[15,16] left-curly-bracket[16,17] ident[17,24] colon[24,25] ident[25,29] right-curly-bracket[29,30] right-curly-bracket[30,31] end=31
```

## parses: tree

```
Stylesheet[0,31]
  rules: AtRule[0,31] name="scope" name[1,6] block[13,31]
    prelude: SimpleBlock[6,13] value="("
      value[0]: Delim[7,8] value="."
      value[1]: Ident[8,12] value="card"
    rules: QualifiedRule[14,30] block[16,30]
      prelude[0]: Delim[14,15] value="."
      prelude[1]: Ident[15,16] value="a"
      declarations: Declaration[17,29] name="outline" name[17,24] value[25,29]
        value: Ident[25,29] value="none"
```

## prints {"mode":"beautify"}: code

```
@scope (.card) {
  .a {
    outline: none;
  }
}

```

## prints {"mode":"minify"}: code

```
@scope(.card){.a{outline:none}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@scope(.card){.a{outline:none}}
```

## prints {"mode":"copy"}: code

```
@scope(.card){.a{outline:none}}
```
