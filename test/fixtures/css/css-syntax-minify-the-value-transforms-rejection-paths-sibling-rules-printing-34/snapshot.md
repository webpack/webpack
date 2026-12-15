## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] number[4,5]integer right-curly-bracket[5,6] ident[6,7] left-curly-bracket[7,8] ident[8,9] colon[9,10] number[10,11]integer right-curly-bracket[11,12] at-keyword[12,18|13,18] whitespace[18,19] ident[19,20] left-curly-bracket[20,21] ident[21,22] left-curly-bracket[22,23] ident[23,24] colon[24,25] number[25,26]integer right-curly-bracket[26,27] right-curly-bracket[27,28] ident[28,29] left-curly-bracket[29,30] ident[30,31] colon[31,32] number[32,33]integer right-curly-bracket[33,34] ident[34,35] left-curly-bracket[35,36] ident[36,37] colon[37,38] number[38,39]integer right-curly-bracket[39,40] end=40
```

## parses: tree

```
Stylesheet[0,40]
  rules[0]: QualifiedRule[0,6] block[1,6]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,5] name="x" name[2,3] value[4,5]
      value: Number[4,5] value=1 integer value[4,5]
  rules[1]: QualifiedRule[6,12] block[7,12]
    prelude: Ident[6,7] value="a"
    declarations: Declaration[8,11] name="y" name[8,9] value[10,11]
      value: Number[10,11] value=2 integer value[10,11]
  rules[2]: AtRule[12,28] name="media" name[13,18] block[20,28]
    prelude[0]: Whitespace[18,19] value=" "
    prelude[1]: Ident[19,20] value="p"
    rules: QualifiedRule[21,27] block[22,27]
      prelude: Ident[21,22] value="i"
      declarations: Declaration[23,26] name="q" name[23,24] value[25,26]
        value: Number[25,26] value=1 integer value[25,26]
  rules[3]: QualifiedRule[28,34] block[29,34]
    prelude: Ident[28,29] value="b"
    declarations: Declaration[30,33] name="x" name[30,31] value[32,33]
      value: Number[32,33] value=1 integer value[32,33]
  rules[4]: QualifiedRule[34,40] block[35,40]
    prelude: Ident[34,35] value="b"
    declarations: Declaration[36,39] name="y" name[36,37] value[38,39]
      value: Number[38,39] value=2 integer value[38,39]
```

## prints {"mode":"beautify"}: code

```
a {
  x: 1;
}
a {
  y: 2;
}
@media p {
  i {
    q: 1;
  }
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
a{x:1;y:2}@media p{i{q:1}}b{x:1;y:2}
```

## prints {"mode":"copy"}: code

```
a{x:1}a{y:2}@media p{i{q:1}}b{x:1}b{y:2}
```
