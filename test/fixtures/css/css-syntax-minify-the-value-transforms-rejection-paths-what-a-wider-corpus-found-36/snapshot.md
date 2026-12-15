## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,14] colon[14,15] number[15,16]integer semicolon[16,17] ident[17,31] colon[31,32] number[32,33]integer semicolon[33,34] ident[34,46] colon[46,47] dimension[47,50|47,48|48,50]integer semicolon[50,51] ident[51,64] colon[64,65] dimension[65,68|65,66|66,68]integer right-curly-bracket[68,69] end=69
```

## parses: tree

```
Stylesheet[0,69]
  rules: QualifiedRule[0,69] block[2,69]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations[0]: Declaration[3,16] name="padding-top" name[3,14] value[15,16]
      value: Number[15,16] value=0 integer value[15,16]
    declarations[1]: Declaration[17,33] name="padding-bottom" name[17,31] value[32,33]
      value: Number[32,33] value=2 integer value[32,33]
    declarations[2]: Declaration[34,50] name="padding-left" name[34,46] value[47,50]
      value: Dimension[47,50] name="px" value=2 integer name[48,50] value[47,48]
    declarations[3]: Declaration[51,68] name="padding-right" name[51,64] value[65,68]
      value: Dimension[65,68] name="px" value=2 integer name[66,68] value[65,66]
```

## prints {"mode":"beautify"}: code

```
.a {
  padding-top: 0;
  padding-bottom: 2;
  padding-left: 2px;
  padding-right: 2px;
}

```

## prints {"mode":"minify"}: code

```
.a{padding-top:0;padding-bottom:2;padding-left:2px;padding-right:2px}
```

## prints {"mode":"copy"}: code

```
.a{padding-top:0;padding-bottom:2;padding-left:2px;padding-right:2px}
```
