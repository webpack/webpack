## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,5] colon[5,6] number[6,7]integer semicolon[7,8] ident[8,14] colon[14,15] number[15,16]integer semicolon[16,17] ident[17,21] colon[21,22] number[22,23]integer semicolon[23,24] ident[24,29] colon[29,30] number[30,31]integer right-curly-bracket[31,32] end=32
```

## parses: tree

```
Stylesheet[0,32]
  rules: QualifiedRule[0,32] block[1,32]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,7] name="top" name[2,5] value[6,7]
      value: Number[6,7] value=0 integer value[6,7]
    declarations[1]: Declaration[8,16] name="bottom" name[8,14] value[15,16]
      value: Number[15,16] value=0 integer value[15,16]
    declarations[2]: Declaration[17,23] name="left" name[17,21] value[22,23]
      value: Number[22,23] value=0 integer value[22,23]
    declarations[3]: Declaration[24,31] name="right" name[24,29] value[30,31]
      value: Number[30,31] value=0 integer value[30,31]
```

## prints {"mode":"beautify"}: code

```
a {
  top: 0;
  bottom: 0;
  left: 0;
  right: 0;
}

```

## prints {"mode":"minify"}: code

```
a{inset:0}
```

## prints {"mode":"minify","environment":{"browsers":["ie 11"],"vendorPrefixes":false}}: code

```
a{top:0;bottom:0;left:0;right:0}
```

## prints {"mode":"minify","environment":{"browsers":["ie 11"]}}: code

```
a{top:0;bottom:0;left:0;right:0}
```

## prints {"mode":"copy"}: code

```
a{top:0;bottom:0;left:0;right:0}
```
