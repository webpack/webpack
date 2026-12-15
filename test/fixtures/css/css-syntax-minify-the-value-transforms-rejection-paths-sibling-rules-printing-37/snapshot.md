## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] number[4,5]integer right-curly-bracket[5,6] ident[6,7] left-curly-bracket[7,8] ident[8,9] colon[9,10] number[10,11]integer right-curly-bracket[11,12] ident[12,13] left-curly-bracket[13,14] ident[14,15] colon[15,16] number[16,17]integer right-curly-bracket[17,18] ident[18,19] left-curly-bracket[19,20] ident[20,21] colon[21,22] number[22,23]integer right-curly-bracket[23,24] end=24
```

## parses: tree

```
Stylesheet[0,24]
  rules[0]: QualifiedRule[0,6] block[1,6]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,5] name="x" name[2,3] value[4,5]
      value: Number[4,5] value=1 integer value[4,5]
  rules[1]: QualifiedRule[6,12] block[7,12]
    prelude: Ident[6,7] value="a"
    declarations: Declaration[8,11] name="y" name[8,9] value[10,11]
      value: Number[10,11] value=2 integer value[10,11]
  rules[2]: QualifiedRule[12,18] block[13,18]
    prelude: Ident[12,13] value="b"
    declarations: Declaration[14,17] name="x" name[14,15] value[16,17]
      value: Number[16,17] value=1 integer value[16,17]
  rules[3]: QualifiedRule[18,24] block[19,24]
    prelude: Ident[18,19] value="b"
    declarations: Declaration[20,23] name="y" name[20,21] value[22,23]
      value: Number[22,23] value=2 integer value[22,23]
```

## prints {"mode":"beautify"}: code

```
a {
  x: 1;
}
a {
  y: 2;
}
b {
  x: 1;
}
b {
  y: 2;
}

```

## prints {"mode":"minify"}: code

```
a,b{x:1;y:2}
```

## prints {"mode":"copy"}: code

```
a{x:1}a{y:2}b{x:1}b{y:2}
```
