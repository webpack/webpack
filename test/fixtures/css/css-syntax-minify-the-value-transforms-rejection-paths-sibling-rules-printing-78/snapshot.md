## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] ident[8,11] right-curly-bracket[11,12] comment[12,20|14,18|12,14]/* ident[20,21] left-curly-bracket[21,22] ident[22,27] colon[27,28] ident[28,31] right-curly-bracket[31,32] end=32
```

## parses: tree

```
Stylesheet[0,32]
  rules[0]: QualifiedRule[0,12] block[1,12]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,11] name="color" name[2,7] value[8,11]
      value: Ident[8,11] value="red"
  rules[1]: QualifiedRule[20,32] block[21,32]
    prelude: Ident[20,21] value="b"
    declarations: Declaration[22,31] name="color" name[22,27] value[28,31]
      value: Ident[28,31] value="red"
```

## prints {"mode":"beautify"}: code

```
a {
  color: red;
} /*! c */
b {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
a{color:red}/*! c */b{color:red}
```

## prints {"mode":"copy"}: code

```
a{color:red}/*! c */b{color:red}
```
