## tokenizes: tokens

```
at-keyword[0,6|1,6] left-parenthesis[6,7] delim[7,8] ident[8,12] right-parenthesis[12,13] left-curly-bracket[13,14] delim[14,15] ident[15,16] left-curly-bracket[16,17] ident[17,28] colon[28,29] number[29,30]integer delim[30,31] number[31,32]integer right-curly-bracket[32,33] right-curly-bracket[33,34] end=34
```

## parses: tree

```
Stylesheet[0,34]
  rules: AtRule[0,34] name="scope" name[1,6] block[13,34]
    prelude: SimpleBlock[6,13] value="("
      value[0]: Delim[7,8] value="."
      value[1]: Ident[8,12] value="card"
    rules: QualifiedRule[14,33] block[16,33]
      prelude[0]: Delim[14,15] value="."
      prelude[1]: Ident[15,16] value="a"
      declarations: Declaration[17,32] name="grid-column" name[17,28] value[29,32]
        value[0]: Number[29,30] value=1 integer value[29,30]
        value[1]: Delim[30,31] value="/"
        value[2]: Number[31,32] value=3 integer value[31,32]
```

## prints {"mode":"beautify"}: code

```
@scope (.card) {
  .a {
    grid-column: 1/3;
  }
}

```

## prints {"mode":"minify"}: code

```
@scope(.card){.a{grid-column:1/3}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@scope(.card){.a{grid-column:1/3}}
```

## prints {"mode":"copy"}: code

```
@scope(.card){.a{grid-column:1/3}}
```
