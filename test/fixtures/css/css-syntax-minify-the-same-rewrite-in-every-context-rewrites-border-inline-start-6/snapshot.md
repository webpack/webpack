## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] delim[8,9] ident[9,13] right-parenthesis[13,14] left-curly-bracket[14,15] delim[15,16] ident[16,17] left-curly-bracket[17,18] ident[18,37] colon[37,38] ident[38,42] right-curly-bracket[42,43] right-curly-bracket[43,44] end=44
```

## parses: tree

```
Stylesheet[0,44]
  rules: AtRule[0,44] name="scope" name[1,6] block[14,44]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,14] value="("
      value[0]: Delim[8,9] value="."
      value[1]: Ident[9,13] value="card"
    rules: QualifiedRule[15,43] block[17,43]
      prelude[0]: Delim[15,16] value="."
      prelude[1]: Ident[16,17] value="a"
      declarations: Declaration[18,42] name="border-inline-start" name[18,37] value[38,42]
        value: Ident[38,42] value="none"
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
@scope (.card){.a{border-inline-start:none}}
```
