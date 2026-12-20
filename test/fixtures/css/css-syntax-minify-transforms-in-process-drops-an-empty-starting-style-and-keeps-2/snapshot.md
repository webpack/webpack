## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,4] colon[4,5] number[5,6]integer right-curly-bracket[6,7] at-keyword[7,22|8,22] left-curly-bracket[22,23] right-curly-bracket[23,24] delim[24,25] ident[25,26] left-curly-bracket[26,27] ident[27,28] colon[28,29] number[29,30]integer right-curly-bracket[30,31] end=31
```

## parses: tree

```
Stylesheet[0,31]
  rules[0]: QualifiedRule[0,7] block[2,7]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations: Declaration[3,6] name="x" name[3,4] value[5,6]
      value: Number[5,6] value=1 integer value[5,6]
  rules[1]: AtRule[7,24] name="starting-style" name[8,22] block[22,24]
  rules[2]: QualifiedRule[24,31] block[26,31]
    prelude[0]: Delim[24,25] value="."
    prelude[1]: Ident[25,26] value="b"
    declarations: Declaration[27,30] name="y" name[27,28] value[29,30]
      value: Number[29,30] value=2 integer value[29,30]
```

## prints {"mode":"beautify"}: code

```
.a {
  x: 1;
}
@starting-style {
}
.b {
  y: 2;
}

```

## prints {"mode":"minify"}: code

```
.a{x:1}.b{y:2}
```

## prints {"mode":"copy"}: code

```
.a{x:1}@starting-style{}.b{y:2}
```
