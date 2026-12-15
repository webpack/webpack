## tokenizes: tokens

```
at-keyword[0,15|1,15] left-curly-bracket[15,16] delim[16,17] ident[17,18] left-curly-bracket[18,19] ident[19,30] colon[30,31] number[31,32]integer semicolon[32,33] ident[33,38] colon[38,39] ident[39,42] semicolon[42,43] ident[43,62] colon[62,63] dimension[63,66|63,64|64,66]integer semicolon[66,67] ident[67,74] colon[74,75] ident[75,80] right-curly-bracket[80,81] right-curly-bracket[81,82] end=82
```

## parses: tree

```
Stylesheet[0,82]
  rules: AtRule[0,82] name="starting-style" name[1,15] block[15,82]
    rules: QualifiedRule[16,81] block[18,81]
      prelude[0]: Delim[16,17] value="."
      prelude[1]: Ident[17,18] value="a"
      declarations[0]: Declaration[19,32] name="margin-left" name[19,30] value[31,32]
        value: Number[31,32] value=0 integer value[31,32]
      declarations[1]: Declaration[33,42] name="color" name[33,38] value[39,42]
        value: Ident[39,42] value="red"
      declarations[2]: Declaration[43,66] name="margin-inline-start" name[43,62] value[63,66]
        value: Dimension[63,66] name="px" value=8 integer name[64,66] value[63,64]
      declarations[3]: Declaration[67,80] name="display" name[67,74] value[75,80]
        value: Ident[75,80] value="block"
```

## prints {"mode":"beautify"}: code

```
@starting-style {
  .a {
    margin-left: 0;
    color: red;
    margin-inline-start: 8px;
    display: block;
  }
}

```

## prints {"mode":"minify"}: code

```
@starting-style{.a{color:red;margin-left:0;margin-inline-start:8px;display:block}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@starting-style{.a{color:red;margin-left:0;margin-inline-start:8px;display:block}}
```

## prints {"mode":"copy"}: code

```
@starting-style{.a{margin-left:0;color:red;margin-inline-start:8px;display:block}}
```
