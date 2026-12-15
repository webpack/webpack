## tokenizes: tokens

```
ident[0,1] colon[1,2] function[2,12|2,11] number[12,13]integer right-parenthesis[13,14] left-curly-bracket[14,15] ident[15,18] colon[18,19] number[19,20]integer right-curly-bracket[20,21] ident[21,22] colon[22,23] colon[23,24] ident[24,30] left-curly-bracket[30,31] ident[31,34] colon[34,35] number[35,36]integer right-curly-bracket[36,37] end=37
```

## parses: tree

```
Stylesheet[0,37]
  rules[0]: QualifiedRule[0,21] block[14,21]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Function[2,14] name="nth-child" name[2,11]
      value: Number[12,13] value=2 integer value[12,13]
    declarations: Declaration[15,20] name="top" name[15,18] value[19,20]
      value: Number[19,20] value=0 integer value[19,20]
  rules[1]: QualifiedRule[21,37] block[30,37]
    prelude[0]: Ident[21,22] value="b"
    prelude[1]: Colon[22,23] value=":"
    prelude[2]: Colon[23,24] value=":"
    prelude[3]: Ident[24,30] value="before"
    declarations: Declaration[31,36] name="top" name[31,34] value[35,36]
      value: Number[35,36] value=0 integer value[35,36]
```

## prints {"mode":"beautify"}: code

```
a:nth-child(2) {
  top: 0;
}
b::before {
  top: 0;
}

```

## prints {"mode":"minify"}: code

```
a:nth-child(2),b:before{top:0}
```

## prints {"mode":"copy"}: code

```
a:nth-child(2){top:0}b::before{top:0}
```
