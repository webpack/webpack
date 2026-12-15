## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] delim[8,9] ident[9,13] right-parenthesis[13,14] left-curly-bracket[14,15] delim[15,16] ident[16,17] left-curly-bracket[17,18] ident[18,30] colon[30,31] ident[31,35] right-curly-bracket[35,36] right-curly-bracket[36,37] end=37
```

## parses: tree

```
Stylesheet[0,37]
  rules: AtRule[0,37] name="scope" name[1,6] block[14,37]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,14] value="("
      value[0]: Delim[8,9] value="."
      value[1]: Ident[9,13] value="card"
    rules: QualifiedRule[15,36] block[17,36]
      prelude[0]: Delim[15,16] value="."
      prelude[1]: Ident[16,17] value="a"
      declarations: Declaration[18,35] name="border-block" name[18,30] value[31,35]
        value: Ident[31,35] value="none"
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
@scope (.card){.a{border-block:none}}
```
