## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,5] colon[5,6] number[6,7]integer right-curly-bracket[7,8] ident[8,9] left-curly-bracket[9,10] ident[10,11] colon[11,12] number[12,13]integer right-curly-bracket[13,14] ident[14,15] left-curly-bracket[15,16] ident[16,19] colon[19,20] number[20,21]integer right-curly-bracket[21,22] ident[22,23] left-curly-bracket[23,24] ident[24,25] colon[25,26] number[26,27]integer right-curly-bracket[27,28] end=28
```

## parses: tree

```
Stylesheet[0,28]
  rules[0]: QualifiedRule[0,8] block[1,8]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,7] name="top" name[2,5] value[6,7]
      value: Number[6,7] value=0 integer value[6,7]
  rules[1]: QualifiedRule[8,14] block[9,14]
    prelude: Ident[8,9] value="i"
    declarations: Declaration[10,13] name="q" name[10,11] value[12,13]
      value: Number[12,13] value=1 integer value[12,13]
  rules[2]: QualifiedRule[14,22] block[15,22]
    prelude: Ident[14,15] value="b"
    declarations: Declaration[16,21] name="top" name[16,19] value[20,21]
      value: Number[20,21] value=0 integer value[20,21]
  rules[3]: QualifiedRule[22,28] block[23,28]
    prelude: Ident[22,23] value="i"
    declarations: Declaration[24,27] name="q" name[24,25] value[26,27]
      value: Number[26,27] value=1 integer value[26,27]
```

## prints {"mode":"beautify"}: code

```
a {
  top: 0;
}
i {
  q: 1;
}
b {
  top: 0;
}
i {
  q: 1;
}

```

## prints {"mode":"minify"}: code

```
a,b{top:0}i{q:1}
```

## prints {"mode":"copy"}: code

```
a{top:0}i{q:1}b{top:0}i{q:1}
```
