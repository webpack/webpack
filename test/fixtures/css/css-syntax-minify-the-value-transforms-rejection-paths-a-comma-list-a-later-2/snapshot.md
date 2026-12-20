## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,13] colon[13,14] ident[14,23] comma[23,24] string[24,31|25,30] semicolon[31,32] ident[32,43] colon[43,44] ident[44,45] comma[45,46] ident[46,55] comma[55,56] string[56,63|57,62] right-curly-bracket[63,64] end=64
```

## parses: tree

```
Stylesheet[0,64]
  rules: QualifiedRule[0,64] block[1,64]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,31] name="font-family" name[2,13] value[14,31]
      value[0]: Ident[14,23] value="-webkit-a"
      value[1]: Comma[23,24] value=","
      value[2]: String[24,31] value="x\",y" value[25,30]
    declarations[1]: Declaration[32,63] name="font-family" name[32,43] value[44,63]
      value[0]: Ident[44,45] value="a"
      value[1]: Comma[45,46] value=","
      value[2]: Ident[46,55] value="-webkit-a"
      value[3]: Comma[55,56] value=","
      value[4]: String[56,63] value="x\",y" value[57,62]
```

## prints {"mode":"beautify"}: code

```
a {
  font-family: -webkit-a, 'x",y';
  font-family: a, -webkit-a, 'x",y';
}

```

## prints {"mode":"minify"}: code

```
a{font-family:a,-webkit-a,'x",y'}
```

## prints {"mode":"copy"}: code

```
a{font-family:-webkit-a,"x\",y";font-family:a,-webkit-a,"x\",y"}
```
