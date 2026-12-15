## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] ident[8,11] right-curly-bracket[11,12] comment[12,23|14,21|12,14]/* ident[23,24] left-curly-bracket[24,25] ident[25,26] colon[26,27] number[27,28]integer right-curly-bracket[28,29] ident[29,30] left-curly-bracket[30,31] ident[31,36] colon[36,37] ident[37,41] right-curly-bracket[41,42] end=42
```

## parses: tree

```
Stylesheet[0,42]
  rules[0]: QualifiedRule[0,12] block[1,12]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,11] name="color" name[2,7] value[8,11]
      value: Ident[8,11] value="red"
  rules[1]: QualifiedRule[23,29] block[24,29]
    prelude: Ident[23,24] value="b"
    declarations: Declaration[25,28] name="x" name[25,26] value[27,28]
      value: Number[27,28] value=1 integer value[27,28]
  rules[2]: QualifiedRule[29,42] block[30,42]
    prelude: Ident[29,30] value="a"
    declarations: Declaration[31,41] name="color" name[31,36] value[37,41]
      value: Ident[37,41] value="blue"
```

## prints {"mode":"beautify"}: code

```
a {
  color: red;
} /*! keep */
b {
  x: 1;
}
a {
  color: blue;
}

```

## prints {"mode":"minify"}: code

```
a{color:red}/*! keep */b{x:1}a{color:blue}
```

## prints {"mode":"copy"}: code

```
a{color:red}/*! keep */b{x:1}a{color:blue}
```
