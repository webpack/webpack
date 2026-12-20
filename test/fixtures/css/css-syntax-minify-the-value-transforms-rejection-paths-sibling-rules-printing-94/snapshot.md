## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] ident[8,11] semicolon[11,12] delim[12,13] colon[13,14] ident[14,19] left-curly-bracket[19,20] ident[20,23] colon[23,24] number[24,25]integer right-curly-bracket[25,26] right-curly-bracket[26,27] ident[27,28] left-curly-bracket[28,29] ident[29,35] colon[35,36] number[36,37]integer right-curly-bracket[37,38] end=38
```

## parses: tree

```
Stylesheet[0,38]
  rules[0]: QualifiedRule[0,27] block[1,27]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,11] name="color" name[2,7] value[8,11]
      value: Ident[8,11] value="red"
    rules: QualifiedRule[12,26] block[19,26]
      prelude[0]: Delim[12,13] value="&"
      prelude[1]: Colon[13,14] value=":"
      prelude[2]: Ident[14,19] value="hover"
      declarations: Declaration[20,25] name="top" name[20,23] value[24,25]
        value: Number[24,25] value=0 integer value[24,25]
  rules[1]: QualifiedRule[27,38] block[28,38]
    prelude: Ident[27,28] value="a"
    declarations: Declaration[29,37] name="margin" name[29,35] value[36,37]
      value: Number[36,37] value=0 integer value[36,37]
```

## prints {"mode":"beautify"}: code

```
a {
  color: red;
  &:hover {
    top: 0;
  }
}
a {
  margin: 0;
}

```

## prints {"mode":"minify"}: code

```
a{color:red;&:hover{top:0}}a{margin:0}
```

## prints {"mode":"copy"}: code

```
a{color:red;&:hover{top:0}}a{margin:0}
```
