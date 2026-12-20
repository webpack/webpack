## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,10] colon[10,11] number[11,12]integer delim[12,13] number[13,14]integer semicolon[14,15] ident[15,16] left-curly-bracket[16,17] ident[17,22] colon[22,23] ident[23,26] right-curly-bracket[26,27] ident[27,38] colon[38,39] number[39,40]integer delim[40,41] number[41,42]integer right-curly-bracket[42,43] end=43
```

## parses: tree

```
Stylesheet[0,43]
  rules: QualifiedRule[0,43] block[1,43]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,14] name="grid-row" name[2,10] value[11,14]
      value[0]: Number[11,12] value=2 integer value[11,12]
      value[1]: Delim[12,13] value="/"
      value[2]: Number[13,14] value=4 integer value[13,14]
    declarations[1]: Declaration[27,42] name="grid-column" name[27,38] value[39,42]
      value[0]: Number[39,40] value=1 integer value[39,40]
      value[1]: Delim[40,41] value="/"
      value[2]: Number[41,42] value=3 integer value[41,42]
    rules: QualifiedRule[15,27] block[16,27]
      prelude: Ident[15,16] value="b"
      declarations: Declaration[17,26] name="color" name[17,22] value[23,26]
        value: Ident[23,26] value="red"
```

## prints {"mode":"beautify"}: code

```
a {
  grid-row: 2/4;
  b {
    color: red;
  }
  grid-column: 1/3;
}

```

## prints {"mode":"minify"}: code

```
a{grid-row:2/4;b{color:red}grid-column:1/3}
```

## prints {"mode":"copy"}: code

```
a{grid-row:2/4;b{color:red}grid-column:1/3}
```
