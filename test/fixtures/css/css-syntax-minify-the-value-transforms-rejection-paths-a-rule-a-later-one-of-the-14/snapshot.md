## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,10] left-curly-bracket[10,11] ident[11,12] left-curly-bracket[12,13] ident[13,16] colon[16,17] number[17,18]integer right-curly-bracket[18,19] ident[19,20] left-curly-bracket[20,21] ident[21,22] colon[22,23] number[23,24]integer right-curly-bracket[24,25] ident[25,26] left-curly-bracket[26,27] ident[27,30] colon[30,31] number[31,32]integer right-curly-bracket[32,33] right-curly-bracket[33,34] end=34
```

## parses: tree

```
Stylesheet[0,34]
  rules: AtRule[0,34] name="media" name[1,6] block[10,34]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,10] value="all"
    rules[0]: QualifiedRule[11,19] block[12,19]
      prelude: Ident[11,12] value="a"
      declarations: Declaration[13,18] name="--x" name[13,16] value[17,18]
        value: Number[17,18] value=1 integer value[17,18]
    rules[1]: QualifiedRule[19,25] block[20,25]
      prelude: Ident[19,20] value="b"
      declarations: Declaration[21,24] name="x" name[21,22] value[23,24]
        value: Number[23,24] value=1 integer value[23,24]
    rules[2]: QualifiedRule[25,33] block[26,33]
      prelude: Ident[25,26] value="a"
      declarations: Declaration[27,32] name="--x" name[27,30] value[31,32]
        value: Number[31,32] value=2 integer value[31,32]
```

## prints {"mode":"beautify"}: code

```
@media all {
  a {
    --x: 1;
  }
  b {
    x: 1;
  }
  a {
    --x: 2;
  }
}

```

## prints {"mode":"minify"}: code

```
@media all{b{x:1}a{--x:2}}
```

## prints {"mode":"copy"}: code

```
@media all{a{--x:1}b{x:1}a{--x:2}}
```
