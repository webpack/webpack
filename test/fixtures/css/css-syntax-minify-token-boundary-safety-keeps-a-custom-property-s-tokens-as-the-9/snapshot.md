## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] ident[4,7] comment[7,13|9,11|7,9]/* right-curly-bracket[13,14] ident[14,15] left-curly-bracket[15,16] ident[16,17] colon[17,18] number[18,19]integer right-curly-bracket[19,20] end=20
```

## parses: tree

```
Stylesheet[0,20]
  rules[0]: QualifiedRule[0,14] block[1,14]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,13] name="c" name[2,3] value[4,7]
      value: Ident[4,7] value="red"
  rules[1]: QualifiedRule[14,20] block[15,20]
    prelude: Ident[14,15] value="b"
    declarations: Declaration[16,19] name="c" name[16,17] value[18,19]
      value: Number[18,19] value=1 integer value[18,19]
```

## prints {"mode":"beautify"}: code

```
a {
  c: red /*!c*/;
}
b {
  c: 1;
}

```

## prints {"mode":"minify"}: code

```
a{c:red}/*!c*/b{c:1}
```

## prints {"mode":"copy"}: code

```
a{c:red/*!c*/}b{c:1}
```
