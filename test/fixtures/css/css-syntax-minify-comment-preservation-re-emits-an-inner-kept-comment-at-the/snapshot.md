## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] ident[8,11] comment[11,19|13,17|11,13]/* right-curly-bracket[19,20] ident[20,21] left-curly-bracket[21,22] ident[22,23] colon[23,24] number[24,25]integer right-curly-bracket[25,26] end=26
```

## parses: tree

```
Stylesheet[0,26]
  rules[0]: QualifiedRule[0,20] block[1,20]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,19] name="color" name[2,7] value[8,11]
      value: Ident[8,11] value="red"
  rules[1]: QualifiedRule[20,26] block[21,26]
    prelude: Ident[20,21] value="b"
    declarations: Declaration[22,25] name="c" name[22,23] value[24,25]
      value: Number[24,25] value=1 integer value[24,25]
```

## prints {"mode":"beautify"}: code

```
a {
  color: red /*! x */;
}
b {
  c: 1;
}

```

## prints {"mode":"minify"}: code

```
a{color:red}/*! x */b{c:1}
```

## prints {"mode":"copy"}: code

```
a{color:red/*! x */}b{c:1}
```
