## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] ident[8,11] semicolon[11,12] ident[12,15] colon[15,16] number[16,17]integer semicolon[17,18] ident[18,25] colon[25,26] ident[26,31] right-curly-bracket[31,32] ident[32,33] left-curly-bracket[33,34] ident[34,39] colon[39,40] ident[40,43] semicolon[43,44] ident[44,48] colon[48,49] number[49,50]integer semicolon[50,51] ident[51,58] colon[58,59] ident[59,64] right-curly-bracket[64,65] end=65
```

## parses: tree

```
Stylesheet[0,65]
  rules[0]: QualifiedRule[0,32] block[1,32]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,11] name="color" name[2,7] value[8,11]
      value: Ident[8,11] value="red"
    declarations[1]: Declaration[12,17] name="top" name[12,15] value[16,17]
      value: Number[16,17] value=0 integer value[16,17]
    declarations[2]: Declaration[18,31] name="display" name[18,25] value[26,31]
      value: Ident[26,31] value="block"
  rules[1]: QualifiedRule[32,65] block[33,65]
    prelude: Ident[32,33] value="c"
    declarations[0]: Declaration[34,43] name="color" name[34,39] value[40,43]
      value: Ident[40,43] value="red"
    declarations[1]: Declaration[44,50] name="left" name[44,48] value[49,50]
      value: Number[49,50] value=0 integer value[49,50]
    declarations[2]: Declaration[51,64] name="display" name[51,58] value[59,64]
      value: Ident[59,64] value="block"
```

## prints {"mode":"beautify"}: code

```
a {
  color: red;
  top: 0;
  display: block;
}
c {
  color: red;
  left: 0;
  display: block;
}

```

## prints {"mode":"minify"}: code

```
a{color:red;display:block;top:0}c{color:red;display:block;left:0}
```

## prints {"mode":"copy"}: code

```
a{color:red;top:0;display:block}c{color:red;left:0;display:block}
```
