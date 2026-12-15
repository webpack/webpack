## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] ident[13,17] semicolon[17,18] ident[18,30] colon[30,31] number[31,32]integer semicolon[32,33] ident[33,46] colon[46,47] ident[47,51] semicolon[51,52] ident[52,63] colon[63,64] number[64,65]integer right-curly-bracket[65,66] end=66
```

## parses: tree

```
Stylesheet[0,66]
  rules: QualifiedRule[0,66] block[1,66]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,17] name="margin-top" name[2,12] value[13,17]
      value: Ident[13,17] value="auto"
    declarations[1]: Declaration[18,32] name="margin-right" name[18,30] value[31,32]
      value: Number[31,32] value=0 integer value[31,32]
    declarations[2]: Declaration[33,51] name="margin-bottom" name[33,46] value[47,51]
      value: Ident[47,51] value="auto"
    declarations[3]: Declaration[52,65] name="margin-left" name[52,63] value[64,65]
      value: Number[64,65] value=0 integer value[64,65]
```

## prints {"mode":"beautify"}: code

```
a {
  margin-top: auto;
  margin-right: 0;
  margin-bottom: auto;
  margin-left: 0;
}

```

## prints {"mode":"minify"}: code

```
a{margin:auto 0}
```

## prints {"mode":"copy"}: code

```
a{margin-top:auto;margin-right:0;margin-bottom:auto;margin-left:0}
```
