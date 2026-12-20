## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] delim[8,9] ident[9,13] right-parenthesis[13,14] left-curly-bracket[14,15] delim[15,16] ident[16,17] left-curly-bracket[17,18] ident[18,25] colon[25,26] ident[26,30] right-curly-bracket[30,31] right-curly-bracket[31,32] end=32
```

## parses: tree

```
Stylesheet[0,32]
  rules: AtRule[0,32] name="scope" name[1,6] block[14,32]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,14] value="("
      value[0]: Delim[8,9] value="."
      value[1]: Ident[9,13] value="card"
    rules: QualifiedRule[15,31] block[17,31]
      prelude[0]: Delim[15,16] value="."
      prelude[1]: Ident[16,17] value="a"
      declarations: Declaration[18,30] name="outline" name[18,25] value[26,30]
        value: Ident[26,30] value="none"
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
@scope (.card){.a{outline:none}}
```
