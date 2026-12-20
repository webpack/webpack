## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,6] colon[6,7] number[7,8]integer semicolon[8,9] ident[9,14] colon[14,15] number[15,16]integer semicolon[16,17] ident[17,23] colon[23,24] number[24,25]integer semicolon[25,26] ident[26,30] colon[30,31] number[31,32]integer right-curly-bracket[32,33] end=33
```

## parses: tree

```
Stylesheet[0,33]
  rules: QualifiedRule[0,33] block[2,33]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations[0]: Declaration[3,8] name="top" name[3,6] value[7,8]
      value: Number[7,8] value=0 integer value[7,8]
    declarations[1]: Declaration[9,16] name="right" name[9,14] value[15,16]
      value: Number[15,16] value=0 integer value[15,16]
    declarations[2]: Declaration[17,25] name="bottom" name[17,23] value[24,25]
      value: Number[24,25] value=0 integer value[24,25]
    declarations[3]: Declaration[26,32] name="left" name[26,30] value[31,32]
      value: Number[31,32] value=0 integer value[31,32]
```

## prints {"mode":"beautify"}: code

```
.a {
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
}

```

## prints {"mode":"minify"}: code

```
.a{inset:0}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 80"]}}: code

```
.a{top:0;right:0;bottom:0;left:0}
```

## prints {"mode":"copy"}: code

```
.a{top:0;right:0;bottom:0;left:0}
```
