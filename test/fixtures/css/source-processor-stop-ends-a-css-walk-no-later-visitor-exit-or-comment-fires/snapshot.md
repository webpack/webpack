## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] number[4,5]integer semicolon[5,6] ident[6,7] colon[7,8] number[8,9]integer semicolon[9,10] ident[10,11] colon[11,12] number[12,13]integer right-curly-bracket[13,14] comment[14,21|16,19|14,16]/* ident[21,22] left-curly-bracket[22,23] ident[23,24] colon[24,25] number[25,26]integer right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules[0]: QualifiedRule[0,14] block[1,14]
    prelude: Ident[0,1] value="x"
    declarations[0]: Declaration[2,5] name="a" name[2,3] value[4,5]
      value: Number[4,5] value=1 integer value[4,5]
    declarations[1]: Declaration[6,9] name="b" name[6,7] value[8,9]
      value: Number[8,9] value=2 integer value[8,9]
    declarations[2]: Declaration[10,13] name="c" name[10,11] value[12,13]
      value: Number[12,13] value=3 integer value[12,13]
  rules[1]: QualifiedRule[21,27] block[22,27]
    prelude: Ident[21,22] value="y"
    declarations: Declaration[23,26] name="d" name[23,24] value[25,26]
      value: Number[25,26] value=4 integer value[25,26]
```

## prints {"mode":"beautify"}: code

```
x {
  a: 1;
  b: 2;
  c: 3;
} /* c */
y {
  d: 4;
}

```

## prints {"mode":"minify"}: code

```
x{a:1;b:2;c:3}y{d:4}
```

## prints {"mode":"copy"}: code

```
x{a:1;b:2;c:3}/* c */y{d:4}
```
