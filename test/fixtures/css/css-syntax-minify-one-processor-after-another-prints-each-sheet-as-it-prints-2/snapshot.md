## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] number[4,5]integer right-curly-bracket[5,6] ident[6,7] left-curly-bracket[7,8] ident[8,9] colon[9,10] number[10,11]integer right-curly-bracket[11,12] ident[12,13] left-curly-bracket[13,14] ident[14,15] colon[15,16] number[16,17]integer right-curly-bracket[17,18] at-keyword[18,24|19,24] whitespace[24,25] ident[25,26] left-curly-bracket[26,27] ident[27,28] left-curly-bracket[28,29] ident[29,30] colon[30,31] number[31,32]integer right-curly-bracket[32,33] right-curly-bracket[33,34] end=34
```

## parses: tree

```
Stylesheet[0,34]
  rules[0]: QualifiedRule[0,6] block[1,6]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,5] name="x" name[2,3] value[4,5]
      value: Number[4,5] value=1 integer value[4,5]
  rules[1]: QualifiedRule[6,12] block[7,12]
    prelude: Ident[6,7] value="a"
    declarations: Declaration[8,11] name="x" name[8,9] value[10,11]
      value: Number[10,11] value=1 integer value[10,11]
  rules[2]: QualifiedRule[12,18] block[13,18]
    prelude: Ident[12,13] value="a"
    declarations: Declaration[14,17] name="x" name[14,15] value[16,17]
      value: Number[16,17] value=1 integer value[16,17]
  rules[3]: AtRule[18,34] name="layer" name[19,24] block[26,34]
    prelude[0]: Whitespace[24,25] value=" "
    prelude[1]: Ident[25,26] value="l"
    rules: QualifiedRule[27,33] block[28,33]
      prelude: Ident[27,28] value="a"
      declarations: Declaration[29,32] name="x" name[29,30] value[31,32]
        value: Number[31,32] value=1 integer value[31,32]
```

## prints {"mode":"beautify"}: code

```
a {
  x: 1;
}
a {
  x: 1;
}
a {
  x: 1;
}
@layer l {
  a {
    x: 1;
  }
}

```

## prints {"mode":"minify"}: code

```
a{x:1}@layer l{a{x:1}}
```

## prints {"mode":"copy"}: code

```
a{x:1}a{x:1}a{x:1}@layer l{a{x:1}}
```
