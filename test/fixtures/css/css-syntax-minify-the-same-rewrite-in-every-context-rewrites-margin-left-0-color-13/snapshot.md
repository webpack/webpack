## tokenizes: tokens

```
at-keyword[0,15|1,15] left-curly-bracket[15,16] delim[16,17] ident[17,18] left-curly-bracket[18,19] ident[19,24] colon[24,25] ident[25,28] semicolon[28,29] ident[29,40] colon[40,41] number[41,42]integer semicolon[42,43] ident[43,62] colon[62,63] dimension[63,66|63,64|64,66]integer semicolon[66,67] ident[67,74] colon[74,75] ident[75,80] right-curly-bracket[80,81] right-curly-bracket[81,82] end=82
```

## parses: tree

```
Stylesheet[0,82]
  rules: AtRule[0,82] name="starting-style" name[1,15] block[15,82]
    rules: QualifiedRule[16,81] block[18,81]
      prelude[0]: Delim[16,17] value="."
      prelude[1]: Ident[17,18] value="a"
      declarations[0]: Declaration[19,28] name="color" name[19,24] value[25,28]
        value: Ident[25,28] value="red"
      declarations[1]: Declaration[29,42] name="margin-left" name[29,40] value[41,42]
        value: Number[41,42] value=0 integer value[41,42]
      declarations[2]: Declaration[43,66] name="margin-inline-start" name[43,62] value[63,66]
        value: Dimension[63,66] name="px" value=8 integer name[64,66] value[63,64]
      declarations[3]: Declaration[67,80] name="display" name[67,74] value[75,80]
        value: Ident[75,80] value="block"
```

## prints {"mode":"beautify"}: code

```
@starting-style {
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
@starting-style{.a{color:red;margin-left:0;margin-inline-start:8px;display:block}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@starting-style{.a{color:red;margin-left:0;margin-inline-start:8px;display:block}}
```

## prints {"mode":"copy"}: code

```
@starting-style{.a{color:red;margin-left:0;margin-inline-start:8px;display:block}}
```
