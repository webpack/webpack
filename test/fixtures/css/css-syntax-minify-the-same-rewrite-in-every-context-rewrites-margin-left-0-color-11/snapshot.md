## tokenizes: tokens

```
at-keyword[0,6|1,6] left-parenthesis[6,7] delim[7,8] ident[8,12] right-parenthesis[12,13] left-curly-bracket[13,14] delim[14,15] ident[15,16] left-curly-bracket[16,17] ident[17,22] colon[22,23] ident[23,26] semicolon[26,27] ident[27,38] colon[38,39] number[39,40]integer semicolon[40,41] ident[41,60] colon[60,61] dimension[61,64|61,62|62,64]integer semicolon[64,65] ident[65,72] colon[72,73] ident[73,78] right-curly-bracket[78,79] right-curly-bracket[79,80] end=80
```

## parses: tree

```
Stylesheet[0,80]
  rules: AtRule[0,80] name="scope" name[1,6] block[13,80]
    prelude: SimpleBlock[6,13] value="("
      value[0]: Delim[7,8] value="."
      value[1]: Ident[8,12] value="card"
    rules: QualifiedRule[14,79] block[16,79]
      prelude[0]: Delim[14,15] value="."
      prelude[1]: Ident[15,16] value="a"
      declarations[0]: Declaration[17,26] name="color" name[17,22] value[23,26]
        value: Ident[23,26] value="red"
      declarations[1]: Declaration[27,40] name="margin-left" name[27,38] value[39,40]
        value: Number[39,40] value=0 integer value[39,40]
      declarations[2]: Declaration[41,64] name="margin-inline-start" name[41,60] value[61,64]
        value: Dimension[61,64] name="px" value=8 integer name[62,64] value[61,62]
      declarations[3]: Declaration[65,78] name="display" name[65,72] value[73,78]
        value: Ident[73,78] value="block"
```

## prints {"mode":"beautify"}: code

```
@scope (.card) {
  .a {
    color: red;
    margin-left: 0;
    margin-inline-start: 8px;
    display: block;
  }
}

```

## prints {"mode":"minify"}: code

```
@scope(.card){.a{color:red;margin-left:0;margin-inline-start:8px;display:block}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@scope(.card){.a{color:red;margin-left:0;margin-inline-start:8px;display:block}}
```

## prints {"mode":"copy"}: code

```
@scope(.card){.a{color:red;margin-left:0;margin-inline-start:8px;display:block}}
```
