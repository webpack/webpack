## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] number[4,5]integer right-curly-bracket[5,6] whitespace[6,7] ident[7,8] left-curly-bracket[8,9] ident[9,10] colon[10,11] ident[11,15] right-curly-bracket[15,16] whitespace[16,17] comment[17,25|19,23|17,19]/* ident[25,26] left-curly-bracket[26,27] ident[27,28] colon[28,29] ident[29,33] right-curly-bracket[33,34] end=34
```

## parses: tree

```
Stylesheet[0,34]
  rules[0]: QualifiedRule[0,6] block[1,6]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,5] name="x" name[2,3] value[4,5]
      value: Number[4,5] value=1 integer value[4,5]
  rules[1]: QualifiedRule[7,16] block[8,16]
    prelude: Ident[7,8] value="b"
    declarations: Declaration[9,15] name="y" name[9,10] value[11,15]
      value: Ident[11,15] value="blue"
  rules[2]: QualifiedRule[25,34] block[26,34]
    prelude: Ident[25,26] value="c"
    declarations: Declaration[27,33] name="z" name[27,28] value[29,33]
      value: Ident[29,33] value="blue"
```

## prints {"mode":"beautify"}: code

```
a {
  x: 1;
}
b {
  y: blue;
}
/*! k */
c {
  z: blue;
}

```

## prints {"mode":"minify"}: code

```
a{x:1}b{y:blue}/*! k */c{z:blue}
```

## prints {"mode":"copy"}: code

```
a{x:1}
b{y:blue}
/*! k */c{z:blue}
```
