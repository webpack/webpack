## tokenizes: tokens

```
at-keyword[0,6|1,6] left-parenthesis[6,7] delim[7,8] ident[8,12] right-parenthesis[12,13] left-curly-bracket[13,14] delim[14,15] ident[15,16] left-curly-bracket[16,17] ident[17,22] colon[22,23] ident[23,26] semicolon[26,27] ident[27,36] colon[36,37] number[37,38]integer delim[38,39] number[39,40]integer right-curly-bracket[40,41] right-curly-bracket[41,42] end=42
```

## parses: tree

```
Stylesheet[0,42]
  rules: AtRule[0,42] name="scope" name[1,6] block[13,42]
    prelude: SimpleBlock[6,13] value="("
      value[0]: Delim[7,8] value="."
      value[1]: Ident[8,12] value="card"
    rules: QualifiedRule[14,41] block[16,41]
      prelude[0]: Delim[14,15] value="."
      prelude[1]: Ident[15,16] value="a"
      declarations[0]: Declaration[17,26] name="color" name[17,22] value[23,26]
        value: Ident[23,26] value="red"
      declarations[1]: Declaration[27,40] name="grid-area" name[27,36] value[37,40]
        value[0]: Number[37,38] value=2 integer value[37,38]
        value[1]: Delim[38,39] value="/"
        value[2]: Number[39,40] value=1 integer value[39,40]
```

## prints {"mode":"beautify"}: code

```
@scope (.card) {
  .a {
    color: red;
    grid-area: 2/1;
  }
}

```

## prints {"mode":"minify"}: code

```
@scope(.card){.a{color:red;grid-area:2/1}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@scope(.card){.a{color:red;grid-area:2/1}}
```

## prints {"mode":"copy"}: code

```
@scope(.card){.a{color:red;grid-area:2/1}}
```
