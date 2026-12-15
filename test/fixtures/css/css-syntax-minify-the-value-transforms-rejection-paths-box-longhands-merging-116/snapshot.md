## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] ident[13,17] semicolon[17,18] ident[18,30] colon[30,31] number[31,32]integer semicolon[32,33] ident[33,46] colon[46,47] number[47,48]integer semicolon[48,49] ident[49,60] colon[60,61] number[61,62]integer right-curly-bracket[62,63] end=63
```

## parses: tree

```
Stylesheet[0,63]
  rules: QualifiedRule[0,63] block[1,63]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,17] name="margin-top" name[2,12] value[13,17]
      value: Ident[13,17] value="auto"
    declarations[1]: Declaration[18,32] name="margin-right" name[18,30] value[31,32]
      value: Number[31,32] value=0 integer value[31,32]
    declarations[2]: Declaration[33,48] name="margin-bottom" name[33,46] value[47,48]
      value: Number[47,48] value=0 integer value[47,48]
    declarations[3]: Declaration[49,62] name="margin-left" name[49,60] value[61,62]
      value: Number[61,62] value=0 integer value[61,62]
```

## prints {"mode":"beautify"}: code

```
a {
  margin-top: auto;
  margin-right: 0;
  margin-bottom: 0;
  margin-left: 0;
}

```

## prints {"mode":"minify"}: code

```
a{margin:auto 0 0}
```

## prints {"mode":"copy"}: code

```
a{margin-top:auto;margin-right:0;margin-bottom:0;margin-left:0}
```
