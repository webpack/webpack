## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] delim[8,9] ident[9,13] right-parenthesis[13,14] left-curly-bracket[14,15] delim[15,16] ident[16,17] left-curly-bracket[17,18] ident[18,24] colon[24,25] ident[25,29] right-curly-bracket[29,30] right-curly-bracket[30,31] end=31
```

## parses: tree

```
Stylesheet[0,31]
  rules: AtRule[0,31] name="scope" name[1,6] block[14,31]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,14] value="("
      value[0]: Delim[8,9] value="."
      value[1]: Ident[9,13] value="card"
    rules: QualifiedRule[15,30] block[17,30]
      prelude[0]: Delim[15,16] value="."
      prelude[1]: Ident[16,17] value="a"
      declarations: Declaration[18,29] name="border" name[18,24] value[25,29]
        value: Ident[25,29] value="none"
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
@scope (.card){.a{border:none}}
```
