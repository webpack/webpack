## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] ident[8,11] right-curly-bracket[11,12] ident[12,13] left-curly-bracket[13,14] delim[14,15] colon[15,16] ident[16,21] left-curly-bracket[21,22] ident[22,27] colon[27,28] ident[28,32] right-curly-bracket[32,33] right-curly-bracket[33,34] end=34
```

## parses: tree

```
Stylesheet[0,34]
  rules[0]: QualifiedRule[0,12] block[1,12]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,11] name="color" name[2,7] value[8,11]
      value: Ident[8,11] value="red"
  rules[1]: QualifiedRule[12,34] block[13,34]
    prelude: Ident[12,13] value="a"
    rules: QualifiedRule[14,33] block[21,33]
      prelude[0]: Delim[14,15] value="&"
      prelude[1]: Colon[15,16] value=":"
      prelude[2]: Ident[16,21] value="hover"
      declarations: Declaration[22,32] name="color" name[22,27] value[28,32]
        value: Ident[28,32] value="blue"
```

## prints {"mode":"beautify"}: code

```
a {
  color: red;
}
a {
  &:hover {
    color: blue;
  }
}

```

## prints {"mode":"minify"}: code

```
a{color:red;&:hover{color:blue}}
```

## prints {"mode":"copy"}: code

```
a{color:red}a{&:hover{color:blue}}
```
