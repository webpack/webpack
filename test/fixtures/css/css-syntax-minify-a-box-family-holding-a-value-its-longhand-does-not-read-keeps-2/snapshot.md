## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] ident[13,16] semicolon[16,17] ident[17,29] colon[29,30] number[30,31]integer semicolon[31,32] ident[32,45] colon[45,46] number[46,47]integer semicolon[47,48] ident[48,59] colon[59,60] number[60,61]integer right-curly-bracket[61,62] end=62
```

## parses: tree

```
Stylesheet[0,62]
  rules: QualifiedRule[0,62] block[1,62]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,16] name="margin-top" name[2,12] value[13,16]
      value: Ident[13,16] value="foo"
    declarations[1]: Declaration[17,31] name="margin-right" name[17,29] value[30,31]
      value: Number[30,31] value=0 integer value[30,31]
    declarations[2]: Declaration[32,47] name="margin-bottom" name[32,45] value[46,47]
      value: Number[46,47] value=0 integer value[46,47]
    declarations[3]: Declaration[48,61] name="margin-left" name[48,59] value[60,61]
      value: Number[60,61] value=0 integer value[60,61]
```

## prints {"mode":"beautify"}: code

```
a {
  margin-top: foo;
  margin-right: 0;
  margin-bottom: 0;
  margin-left: 0;
}

```

## prints {"mode":"minify"}: code

```
a{margin-top:foo;margin-right:0;margin-bottom:0;margin-left:0}
```

## prints {"mode":"copy"}: code

```
a{margin-top:foo;margin-right:0;margin-bottom:0;margin-left:0}
```
