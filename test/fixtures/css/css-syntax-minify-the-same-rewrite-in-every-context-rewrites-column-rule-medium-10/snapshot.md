## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] delim[8,9] ident[9,13] right-parenthesis[13,14] left-curly-bracket[14,15] delim[15,16] ident[16,17] left-curly-bracket[17,18] ident[18,29] colon[29,30] ident[30,36] whitespace[36,37] ident[37,41] right-curly-bracket[41,42] right-curly-bracket[42,43] end=43
```

## parses: tree

```
Stylesheet[0,43]
  rules: AtRule[0,43] name="scope" name[1,6] block[14,43]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,14] value="("
      value[0]: Delim[8,9] value="."
      value[1]: Ident[9,13] value="card"
    rules: QualifiedRule[15,42] block[17,42]
      prelude[0]: Delim[15,16] value="."
      prelude[1]: Ident[16,17] value="a"
      declarations: Declaration[18,41] name="column-rule" name[18,29] value[30,41]
        value[0]: Ident[30,36] value="medium"
        value[1]: Whitespace[36,37] value=" "
        value[2]: Ident[37,41] value="none"
```

## prints {"mode":"beautify"}: code

```
@scope (.card) {
  .a {
    column-rule: medium none;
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
@scope (.card){.a{column-rule:medium none}}
```
