## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] ident[8,11] semicolon[11,12] ident[12,15] colon[15,16] number[16,17]integer semicolon[17,18] ident[18,25] colon[25,26] ident[26,31] right-curly-bracket[31,32] end=32
```

## parses: tree

```
Stylesheet[0,32]
  rules: QualifiedRule[0,32] block[1,32]
    prelude: Ident[0,1] value="d"
    declarations[0]: Declaration[2,11] name="color" name[2,7] value[8,11]
      value: Ident[8,11] value="red"
    declarations[1]: Declaration[12,17] name="top" name[12,15] value[16,17]
      value: Number[16,17] value=0 integer value[16,17]
    declarations[2]: Declaration[18,31] name="display" name[18,25] value[26,31]
      value: Ident[26,31] value="block"
```

## prints {"mode":"beautify"}: code

```
d {
  color: red;
  top: 0;
  display: block;
}

```

## prints {"mode":"minify"}: code

```
d{color:red;display:block;top:0}
```

## prints {"mode":"copy"}: code

```
d{color:red;top:0;display:block}
```
