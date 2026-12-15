## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,5] colon[5,6] ident[6,9] semicolon[9,10] ident[10,15] colon[15,16] number[16,17]integer semicolon[17,18] ident[18,24] colon[24,25] number[25,26]integer semicolon[26,27] ident[27,31] colon[31,32] number[32,33]integer right-curly-bracket[33,34] end=34
```

## parses: tree

```
Stylesheet[0,34]
  rules: QualifiedRule[0,34] block[1,34]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,9] name="top" name[2,5] value[6,9]
      value: Ident[6,9] value="foo"
    declarations[1]: Declaration[10,17] name="right" name[10,15] value[16,17]
      value: Number[16,17] value=0 integer value[16,17]
    declarations[2]: Declaration[18,26] name="bottom" name[18,24] value[25,26]
      value: Number[25,26] value=0 integer value[25,26]
    declarations[3]: Declaration[27,33] name="left" name[27,31] value[32,33]
      value: Number[32,33] value=0 integer value[32,33]
```

## prints {"mode":"beautify"}: code

```
a {
  top: foo;
  right: 0;
  bottom: 0;
  left: 0;
}

```

## prints {"mode":"minify"}: code

```
a{top:foo;right:0;bottom:0;left:0}
```

## prints {"mode":"copy"}: code

```
a{top:foo;right:0;bottom:0;left:0}
```
