## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,5] colon[5,6] number[6,7]integer right-curly-bracket[7,8] left-square-bracket[8,9] ident[9,10] right-square-bracket[10,11] ident[11,13] left-curly-bracket[13,14] ident[14,17] colon[17,18] number[18,19]integer right-curly-bracket[19,20] end=20
```

## parses: tree

```
Stylesheet[0,20]
  rules[0]: QualifiedRule[0,8] block[1,8]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,7] name="top" name[2,5] value[6,7]
      value: Number[6,7] value=0 integer value[6,7]
  rules[1]: QualifiedRule[8,20] block[13,20]
    prelude[0]: SimpleBlock[8,11] value="["
      value: Ident[9,10] value="c"
    prelude[1]: Ident[11,13] value=" b"
    declarations: Declaration[14,19] name="top" name[14,17] value[18,19]
      value: Number[18,19] value=0 integer value[18,19]
```

## prints {"mode":"beautify"}: code

```
a {
  top: 0;
}
[c] b {
  top: 0;
}

```

## prints {"mode":"minify"}: code

```
a{top:0}[c] b{top:0}
```

## prints {"mode":"copy"}: code

```
a{top:0}[c] b{top:0}
```
