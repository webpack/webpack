## tokenizes: tokens

```
whitespace[0,2] ident[2,4] colon[4,5] ident[5,10] whitespace[10,13] comma[13,14] whitespace[14,16] ident[16,18] colon[18,19] ident[19,24] whitespace[24,27] left-curly-bracket[27,28] ident[28,33] colon[33,34] ident[34,37] right-curly-bracket[37,38] end=38
```

## parses: tree

```
Stylesheet[0,38]
  rules: QualifiedRule[2,38] block[27,38]
    prelude[0]: Ident[2,4] value="h1"
    prelude[1]: Colon[4,5] value=":"
    prelude[2]: Ident[5,10] value="after"
    prelude[3]: Whitespace[10,13] value="   "
    prelude[4]: Comma[13,14] value=","
    prelude[5]: Whitespace[14,16] value="  "
    prelude[6]: Ident[16,18] value="h2"
    prelude[7]: Colon[18,19] value=":"
    prelude[8]: Ident[19,24] value="after"
    prelude[9]: Whitespace[24,27] value="   "
    declarations: Declaration[28,37] name="color" name[28,33] value[34,37]
      value: Ident[34,37] value="red"
```

## prints {"mode":"beautify"}: code

```
h1:after , h2:after {
  color: red;
}
```

## prints {"mode":"minify"}: code

```
h1:after,h2:after{color:red}
```

## prints {"mode":"copy"}: code

```
  h1:after   ,  h2:after   {color:red}
```
