## tokenizes: tokens

```
ident[0,1] comma[1,2] ident[2,3] left-curly-bracket[3,4] ident[4,9] colon[9,10] ident[10,13] semicolon[13,14] ident[14,17] colon[17,18] dimension[18,21|18,19|19,21]integer semicolon[21,22] ident[22,29] colon[29,30] number[30,31]integer semicolon[31,32] ident[32,39] colon[39,40] number[40,41]integer right-curly-bracket[41,42] end=42
```

## parses: tree

```
Stylesheet[0,42]
  rules: QualifiedRule[0,42] block[3,42]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Comma[1,2] value=","
    prelude[2]: Ident[2,3] value="b"
    declarations[0]: Declaration[4,13] name="color" name[4,9] value[10,13]
      value: Ident[10,13] value="red"
    declarations[1]: Declaration[14,21] name="top" name[14,17] value[18,21]
      value: Dimension[18,21] name="px" value=1 integer name[19,21] value[18,19]
    declarations[2]: Declaration[22,31] name="padding" name[22,29] value[30,31]
      value: Number[30,31] value=0 integer value[30,31]
    declarations[3]: Declaration[32,41] name="z-index" name[32,39] value[40,41]
      value: Number[40,41] value=1 integer value[40,41]
```

## prints {"mode":"beautify"}: code

```
a,
b {
  color: red;
  top: 1px;
  padding: 0;
  z-index: 1;
}

```

## prints {"mode":"minify"}: code

```
a,b{color:red;z-index:1;padding:0;top:1px}
```

## prints {"mode":"copy"}: code

```
a,b{color:red;top:1px;padding:0;z-index:1}
```
