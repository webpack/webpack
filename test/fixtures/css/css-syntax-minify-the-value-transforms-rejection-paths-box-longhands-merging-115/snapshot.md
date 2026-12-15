## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,13] colon[13,14] number[14,15]integer semicolon[15,16] ident[16,30] colon[30,31] number[31,34]number semicolon[34,35] ident[35,47] colon[47,48] number[48,49]integer semicolon[49,50] ident[50,63] colon[63,64] number[64,65]integer right-curly-bracket[65,66] end=66
```

## parses: tree

```
Stylesheet[0,66]
  rules: QualifiedRule[0,66] block[1,66]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,15] name="padding-top" name[2,13] value[14,15]
      value: Number[14,15] value=0 integer value[14,15]
    declarations[1]: Declaration[16,34] name="padding-bottom" name[16,30] value[31,34]
      value: Number[31,34] value=0.25 value[31,34]
    declarations[2]: Declaration[35,49] name="padding-left" name[35,47] value[48,49]
      value: Number[48,49] value=0 integer value[48,49]
    declarations[3]: Declaration[50,65] name="padding-right" name[50,63] value[64,65]
      value: Number[64,65] value=0 integer value[64,65]
```

## prints {"mode":"beautify"}: code

```
a {
  padding-top: 0;
  padding-bottom: 0.25;
  padding-left: 0;
  padding-right: 0;
}

```

## prints {"mode":"minify"}: code

```
a{padding-top:0;padding-bottom:.25;padding-left:0;padding-right:0}
```

## prints {"mode":"copy"}: code

```
a{padding-top:0;padding-bottom:.25;padding-left:0;padding-right:0}
```
