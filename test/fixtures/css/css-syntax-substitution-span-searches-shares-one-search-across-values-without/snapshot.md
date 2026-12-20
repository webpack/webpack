## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,5] colon[5,6] number[6,7]integer semicolon[7,8] ident[8,11] colon[11,12] number[12,13]integer semicolon[13,14] ident[14,19] colon[19,20] number[20,21]integer right-curly-bracket[21,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
  rules: QualifiedRule[0,22] block[1,22]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,7] name="one" name[2,5] value[6,7]
      value: Number[6,7] value=1 integer value[6,7]
    declarations[1]: Declaration[8,13] name="two" name[8,11] value[12,13]
      value: Number[12,13] value=2 integer value[12,13]
    declarations[2]: Declaration[14,21] name="three" name[14,19] value[20,21]
      value: Number[20,21] value=3 integer value[20,21]
```

## prints {"mode":"beautify"}: code

```
a {
  one: 1;
  two: 2;
  three: 3;
}

```

## prints {"mode":"minify"}: code

```
a{one:1;two:2;three:3}
```

## prints {"mode":"copy"}: code

```
a{one:1;two:2;three:3}
```
