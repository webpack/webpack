## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,6] colon[6,7] left-parenthesis[7,8] semicolon[8,9] ident[9,14] colon[14,15] ident[15,20] semicolon[20,21] right-curly-bracket[21,22] delim[22,23] ident[23,24] left-curly-bracket[24,25] ident[25,30] colon[30,31] ident[31,34] semicolon[34,35] ident[35,38] colon[38,39] right-parenthesis[39,40] semicolon[40,41] ident[41,46] colon[46,47] dimension[47,51|47,49|49,51]integer right-curly-bracket[51,52] end=52
```

## parses: tree

```
Stylesheet[0,52]
  rules: QualifiedRule[0,52] block[2,52]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations: Declaration[3,52] name="--x" name[3,6] value[7,52]
      value: SimpleBlock[7,52] value="("
        value[0]: Semicolon[8,9] value=";"
        value[1]: Ident[9,14] value="color"
        value[2]: Colon[14,15] value=":"
        value[3]: Ident[15,20] value="green"
        value[4]: Semicolon[20,21] value=";"
        value[5]: RightCurlyBracket[21,22] value="}"
        value[6]: Delim[22,23] value="."
        value[7]: Ident[23,24] value="b"
        value[8]: SimpleBlock[24,52] value="{"
          value[0]: Ident[25,30] value="color"
          value[1]: Colon[30,31] value=":"
          value[2]: Ident[31,34] value="red"
          value[3]: Semicolon[34,35] value=";"
          value[4]: Ident[35,38] value="--y"
          value[5]: Colon[38,39] value=":"
          value[6]: RightParenthesis[39,40] value=")"
          value[7]: Semicolon[40,41] value=";"
          value[8]: Ident[41,46] value="width"
          value[9]: Colon[46,47] value=":"
          value[10]: Dimension[47,51] name="px" value=10 integer name[49,51] value[47,49]
```

## prints {"mode":"beautify"}: code

```
.a {
  --x: (;color:green;}.b{color:red;--y:);width:10px});
}

```

## prints {"mode":"minify"}: code

```
.a{--x:(;color:green;}.b{color:red;--y:);width:10px}
```

## prints {"mode":"copy"}: code

```
.a{--x:(;color:green;}.b{color:red;--y:);width:10px}
```
